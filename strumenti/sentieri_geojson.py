#!/usr/bin/env python3
"""Crea un file GeoJSON leggero con i sentieri ufficiali della Regione Valle d'Aosta.

Legge dati-sentieri/sentieri.zip SENZA modificarlo e scrive:
- dati-sentieri/sentieri.geojson: tutti i dati, formato standard;
- app-mobile/src/data/sentieri-vda.json: solo ciò che serve alla mappa dell'app, in forma compatta.

Si esegue dal Terminale (non serve internet, non servono librerie da installare):

    python3 strumenti/sentieri_geojson.py
    python3 strumenti/sentieri_geojson.py --tolleranza 10     # file più piccolo, linee meno precise

Le coordinate vengono dal KMZ, che è già in latitudine/longitudine (WGS84, come il GPS).
I dati descrittivi vengono dal file .dbf dello shapefile. I due file hanno lo stesso ordine:
lo script controlla che i codici corrispondano e si ferma se non è così.

Dati forniti dalla Struttura Forestazione e Sentieristica della Regione Autonoma Valle d'Aosta.
Licenza CC BY 4.0: https://creativecommons.org/licenses/by/4.0/deed.it
"""
import argparse
import io
import json
import math
import re
import struct
import sys
import zipfile
from pathlib import Path

CARTELLA = Path(__file__).resolve().parent.parent / "dati-sentieri"
METRI_PER_GRADO = 111320
LATITUDINE_MEDIA = 45.7


def leggi_dbf(dati):
    """Legge una tabella .dbf e restituisce una lista di dizionari."""
    numero, inizio, lunghezza = struct.unpack("<IHH", dati[4:12])
    campi, p = [], 32
    while dati[p] != 13:
        campi.append((dati[p:p + 11].split(b"\0")[0].decode("ascii"), dati[p + 16]))
        p += 32
    righe = []
    for n in range(numero):
        p = inizio + n * lunghezza + 1
        riga = {}
        for nome, larghezza in campi:
            riga[nome] = dati[p:p + larghezza].decode("utf-8").strip(" \0")
            p += larghezza
        righe.append(riga)
    return righe


def leggi_kmz(dati):
    """Restituisce una lista di (codice, [(lon, lat), ...])."""
    testo = zipfile.ZipFile(io.BytesIO(dati)).read("doc.kml").decode("utf-8")
    risultato = []
    for blocco in re.findall(r"<Placemark.*?</Placemark>", testo, re.S):
        codice = re.search(r"<td>CodSen</td>\s*<td>(.*?)</td>", blocco).group(1)
        linee = re.findall(r"<coordinates>(.*?)</coordinates>", blocco, re.S)
        if len(linee) != 1:
            sys.exit(f"Errore: {codice} ha {len(linee)} linee, ne era attesa una.")
        punti = [tuple(map(float, c.split(",")[:2])) for c in linee[0].split()]
        punti.reverse()  # il KMZ elenca i punti al contrario rispetto allo shapefile
        risultato.append((codice, punti))
    return risultato


def in_metri(punto):
    """Converte (lon, lat) in metri: approssimazione valida su una zona piccola come la Valle."""
    lon, lat = punto
    return (lon * METRI_PER_GRADO * math.cos(math.radians(LATITUDINE_MEDIA)), lat * METRI_PER_GRADO)


def distanza_da_segmento(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    quadrato = dx * dx + dy * dy
    t = 0 if quadrato == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / quadrato))
    return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)


def semplifica(punti, tolleranza):
    """Algoritmo di Douglas-Peucker: toglie i punti che spostano la linea meno della tolleranza (metri)."""
    metri = [in_metri(p) for p in punti]
    tenuti = {0, len(punti) - 1}
    da_fare = [(0, len(punti) - 1)]
    while da_fare:
        inizio, fine = da_fare.pop()
        massimo, indice = tolleranza, None
        for i in range(inizio + 1, fine):
            d = distanza_da_segmento(metri[i], metri[inizio], metri[fine])
            if d > massimo:
                massimo, indice = d, i
        if indice is not None:
            tenuti.add(indice)
            da_fare += [(inizio, indice), (indice, fine)]
    return [punti[i] for i in sorted(tenuti)]


def codifica(punti):
    """Comprime una linea in una stringa corta ("encoded polyline"): scrive solo le differenze tra un punto e il successivo."""
    testo, lat_prima, lon_prima = [], 0, 0
    for lon, lat in punti:
        lat, lon = round(lat * 1e5), round(lon * 1e5)
        for differenza in (lat - lat_prima, lon - lon_prima):
            valore = ~(differenza << 1) if differenza < 0 else differenza << 1
            while valore >= 0x20:
                testo.append(chr((0x20 | (valore & 0x1F)) + 63))
                valore >>= 5
            testo.append(chr(valore + 63))
        lat_prima, lon_prima = lat, lon
    return "".join(testo)


def intero(testo):
    """Numero intero, oppure None se il valore manca o è 0 (nei dati 0 significa 'non indicato')."""
    return int(float(testo or 0)) or None


def proprieta(riga):
    """Sceglie i campi utili e dà loro nomi comprensibili."""
    return {
        "codice": riga["CodSen"],
        "nome": riga["sen_nome_s"],
        "segnavia": riga["nuovo_segn"] or None,
        "difficolta": riga["sen_diffic"] or None,
        "partenza": riga["sen_locali"] or None,
        "arrivo": riga["sen_loca_1"] or None,
        "quota_partenza": intero(riga["sen_quota_"]),
        "quota_arrivo": intero(riga["sen_quota1"]),
        "lunghezza_m": round(float(riga["shape_Leng"])),
        "minuti_andata": int(riga["sen_tota_2"]) * 60 + int(riga["sen_tota_3"]) or None,
        "minuti_ritorno": int(riga["sen_tota_4"]) * 60 + int(riga["sen_tota_5"]) or None,
        "periodo": riga["sen_period"] or None,
    }


def main():
    parser = argparse.ArgumentParser(description="Crea sentieri.geojson dai dati della Regione.")
    parser.add_argument("--zip", type=Path, default=CARTELLA / "sentieri.zip")
    parser.add_argument("--uscita", type=Path, default=CARTELLA / "sentieri.geojson")
    parser.add_argument("--app", type=Path, default=CARTELLA.parent / "app-mobile/src/data/sentieri-vda.json")
    parser.add_argument("--tolleranza", type=float, default=5, help="metri (predefinito: 5)")
    opzioni = parser.parse_args()

    with zipfile.ZipFile(opzioni.zip) as archivio:
        righe = leggi_dbf(archivio.read("shape/sentieri.dbf"))
        linee = leggi_kmz(archivio.read("kmz/sentieri.kmz"))
    if [r["CodSen"] for r in righe] != [codice for codice, _ in linee]:
        sys.exit("Errore: shapefile e KMZ non hanno gli stessi sentieri nello stesso ordine.")

    elementi, prima, dopo = [], 0, 0
    for numero, (riga, (_, punti)) in enumerate(zip(righe, linee)):
        semplici = semplifica(punti, opzioni.tolleranza)
        prima, dopo = prima + len(punti), dopo + len(semplici)
        elementi.append({
            "type": "Feature",
            "id": numero,  # i codici non sono tutti unici, quindi usiamo un numero
            "properties": proprieta(riga),
            # 5 decimali = circa 1 metro
            "geometry": {"type": "LineString", "coordinates": [[round(x, 5), round(y, 5)] for x, y in semplici]},
        })
    risultato = {
        "type": "FeatureCollection",
        "attribuzione": "Dati forniti dalla Struttura Forestazione e Sentieristica della Regione Autonoma Valle d'Aosta.",
        "licenza": "https://creativecommons.org/licenses/by/4.0/deed.it",
        "modifiche": f"Linee semplificate (tolleranza {opzioni.tolleranza:g} m), coordinate arrotondate, campi scelti e rinominati.",
        "features": elementi,
    }
    opzioni.uscita.write_text(json.dumps(risultato, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    # Per l'app: una riga per sentiero, nell'ordine letto da app-mobile/src/lib/sentieri.ts.
    codici = [e["properties"]["codice"] for e in elementi]
    compatti = []
    for e in elementi:
        p = e["properties"]
        # Codice ripetuto = sentiero diviso in pezzi, ognuno con il tempo totale: i tempi sarebbero sbagliati, non li mostriamo.
        intero_unico = codici.count(p["codice"]) == 1
        compatti.append([
            p["segnavia"], p["difficolta"], codifica(e["geometry"]["coordinates"]), p["nome"], p["lunghezza_m"],
            p["minuti_andata"] if intero_unico else None, p["minuti_ritorno"] if intero_unico else None,
            p["quota_partenza"], p["quota_arrivo"], p["periodo"],
        ])
    opzioni.app.write_text(json.dumps(compatti, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"File per l'app: {opzioni.app.stat().st_size / 1e6:.1f} MB")
    print(f"{len(elementi)} sentieri, punti da {prima} a {dopo}, {opzioni.uscita.stat().st_size / 1e6:.1f} MB: {opzioni.uscita}")


if __name__ == "__main__":
    main()
