#!/usr/bin/env python3
"""Scarica da OpenStreetMap il confine della Valle d'Aosta, con tutti i suoi punti.

Dal Terminale del Mac, nella cartella ProgettoFontane (serve internet, nessuna libreria da installare):
    python3 strumenti/scarica_confine_osm.py

Scrive dati-confine/confine_osm.geojson. NON modifica l'app né il database: prima si controlla il contorno.
Dati (c) OpenStreetMap contributors, licenza ODbL.
"""
import json
import math
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

from mappa_sentieri import scarica

RADICE = Path(__file__).resolve().parent.parent
QUERY = ('[out:json][timeout:180];relation["boundary"="administrative"]'
         '["admin_level"="4"]["ISO3166-2"="IT-23"];out geom;')

# Nominatim dà il contorno già unito con una sola richiesta; polygon_threshold=0 vuol dire "non semplificare".
NOMINATIM = ("https://nominatim.openstreetmap.org/search?state=Valle+d%27Aosta&country=Italia&format=jsonv2"
             "&polygon_geojson=1&polygon_threshold=0&addressdetails=1&limit=5")


def da_nominatim():
    """Restituisce (contorno, numero della relazione OSM), oppure None se il servizio non risponde bene."""
    print("Provo nominatim.openstreetmap.org ...", file=sys.stderr)
    r = subprocess.run(["curl", "-sS", "--fail", "-m", "60", "-A", "AcquaVDA-progetto-scolastico/1.0", NOMINATIM],
                       capture_output=True)
    try:
        risultati = json.loads(r.stdout)
    except ValueError:
        print("  non ha funzionato:", (r.stderr or r.stdout[:200]).decode(errors="replace").strip(), file=sys.stderr)
        return None
    for x in risultati:
        g = x.get("geojson", {})
        regione = x.get("address", {}).get("ISO3166-2-lvl4") == "IT-23" and x.get("addresstype") == "state"
        if x.get("osm_type") == "relation" and regione and g.get("type") == "Polygon" and len(g["coordinates"]) == 1:
            return [tuple(p) for p in g["coordinates"][0]], x["osm_id"]
    trovati = [(x.get("display_name"), x.get("addresstype"), x.get("geojson", {}).get("type")) for x in risultati]
    print(f"  non ha trovato il contorno della regione: {trovati}", file=sys.stderr)
    return None


def unisci(tratti):
    """Il confine in OSM è diviso in tratti: li attacca uno dopo l'altro finché l'anello si chiude."""
    resto = [list(t) for t in tratti]
    anelli = []
    while resto:
        anello = resto.pop(0)
        while anello[0] != anello[-1]:
            for i, t in enumerate(resto):
                if t[0] == anello[-1]:
                    anello += t[1:]
                elif t[-1] == anello[-1]:
                    anello += t[-2::-1]
                else:
                    continue
                resto.pop(i)
                break
            else:
                sys.exit("Il confine scaricato è incompleto: un tratto non si collega. Riprova più tardi.")
        anelli.append(anello)
    return anelli


def metri(a, b):
    return math.hypot((a[0] - b[0]) * 111195 * math.cos(math.radians(a[1])), (a[1] - b[1]) * 111195)


def da_overpass():
    risposta = scarica(QUERY)
    dati = risposta if isinstance(risposta, dict) else json.loads(risposta)
    relazioni = [e for e in dati["elements"] if e["type"] == "relation"]
    if len(relazioni) != 1:
        sys.exit(f"Mi aspettavo un solo confine, trovati {len(relazioni)}.")
    r = relazioni[0]
    tratti = [[(p["lon"], p["lat"]) for p in m["geometry"]]
              for m in r["members"] if m["type"] == "way" and m.get("role") in ("outer", "")]
    anelli = unisci(tratti)
    if len(anelli) != 1:
        sys.exit(f"Mi aspettavo un solo contorno, trovati {len(anelli)}.")
    return anelli[0], r["id"]


def main():
    anello, relazione = da_nominatim() or da_overpass()
    cartella = RADICE / "dati-confine"
    cartella.mkdir(exist_ok=True)
    uscita = cartella / "confine_osm.geojson"
    uscita.write_text(json.dumps({
        "type": "Feature",
        "properties": {"fonte": "OpenStreetMap contributors (ODbL)", "relazione": relazione,
                       "scaricato_il": date.today().isoformat()},
        "geometry": {"type": "Polygon", "coordinates": [anello]},
    }), encoding="utf-8")

    giro = sum(metri(a, b) for a, b in zip(anello, anello[1:]))
    attuale = json.loads(re.search(r"= (\[\[.*\]\]);", (RADICE / "app-mobile/src/data/confine-vda.ts").read_text(encoding="utf-8")).group(1))
    print(f"Fatto: {uscita.relative_to(RADICE)}")
    print(f"Punti: {len(anello)} (adesso nell'app: {len(attuale)}). Lunghezza: {giro / 1000:.1f} km, un punto ogni {giro / len(anello):.0f} m.")


if __name__ == "__main__":
    main()
