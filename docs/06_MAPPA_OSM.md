# 06 - Mappa e OpenStreetMap

> Documento di studio. Stato al 2026-11-16. Dettagli di licenza e limiti: `DECISIONI_TECNICHE.md` (D07, D08, D34, D38).

## Cos'è
**OpenStreetMap (OSM)** è una mappa del mondo creata e corretta da volontari, con dati liberi (licenza ODbL: va citata l'attribuzione). **MapLibre GL JS** è la libreria che disegna la mappa. Una **tessera** (tile) è un pezzetto di mappa scaricato mentre ti sposti.

## Perché serve
Per mostrare i punti, le strade e i sentieri con dati liberi, senza chiave a pagamento.

## Come funziona
La mappa è una **pagina web** caricata in una **WebView** dentro l'app (`components/mappa.tsx`). L'app e la pagina si parlano con messaggi: i punti vengono scritti dentro la pagina; quando l'utente tocca la mappa, la pagina rimanda un messaggio con `postMessage`.

## Nel nostro progetto
- **Stile e tessere**: OpenFreeMap (`https://tiles.openfreemap.org/styles/liberty`), dati OpenStreetMap. *Nota*: D08 nel file delle decisioni risulta ancora "da decidere"; da aggiornare.
- **Non usiamo** i server pubblici di openstreetmap.org per le tessere (D07).
- **Satellite**: EOX Sentinel-2 e ortofoto AGEA 2022/2023/2024 (AGEA fino a zoom 18; sotto zoom 12 si usa EOX). Attribuzioni nelle Informazioni.
- **3D**: rilievo con tessere Terrarium; si attiva dal pulsante.
- **Punti**: icone per tipo e stato (15 icone, `data/icone-punti.ts`); i punti vicini si raggruppano in un cerchio più grande quanto più sono densi (clustering di MapLibre).
- **Avvisi**: segnaposto temporanei sulla mappa.
- **Confine**: linea tratteggiata con bordo bianco preparata da Mayo con i dati ISTAT (D38); ora usa il contorno di OpenStreetMap (D47).
- **Comune/frazione**: letti con **Nominatim** quando si sceglie dove mettere un punto (max 1 richiesta al secondo, cache, nome dell'app nello User-Agent).
- **Percorsi**: OpenRouteService (dati OSM). Si manda solo partenza e arrivo.

## Codice importante
Il livello satellite e il 3D si creano **una volta** e poi si accendono o spengono (prima si ricostruivano a ogni cambio e la mappa "lagga"):
```js
function impostaSatellite(attivo) { voglioSatellite = !!attivo; richiediStato(); }
```

## Livello sentieri
I sentieri non vengono da OpenStreetMap ma dalla Regione Valle d'Aosta (licenza CC BY 4.0). Il pulsante 🥾 li mostra sopra la mappa o sopra il satellite.
1. `strumenti/sentieri_geojson.py` trasforma i dati della Regione in un file compresso.
2. Alla prima accensione la pagina manda all'app il messaggio `servono-sentieri`; l'app risponde con i dati.
3. MapLibre disegna tre livelli: bordo bianco, linea colorata per difficoltà, numero del segnavia (da zoom 12).
4. Toccando un sentiero la pagina cerca le linee entro 14 pixel dal dito e manda all'app i loro numeri; l'app legge i dati (`lib/sentieri.ts`) e apre la scheda.

## Limiti conosciuti
- OpenFreeMap non garantisce continuità ("as is"); chi integra il servizio deve avere almeno 18 anni (D08): **da chiarire**.
- Tessere satellitari e DEM sono servizi esterni con le proprie condizioni.
- Il confine mostrato non è un'indicazione legale: lo disegnano i volontari di OpenStreetMap (D47).
- Prima di una pubblicazione vera vanno riverificati limiti e licenze di tutti i servizi.

## Cosa dobbiamo sapere spiegare
1. Cos'è OSM e perché va citata (ODbL, attribuzione).
2. Differenza tra dati OSM e tessere (chi le prepara e le serve).
3. Perché non usiamo i tile pubblici di openstreetmap.org.
4. Come l'app e la WebView comunicano.
5. Come funziona il raggruppamento dei punti.

## Domande possibili
- *La mappa è gratis per sempre?* No: dipende da servizi gratuiti senza garanzie.
- *Dove si legge l'attribuzione?* Nella mappa e nella schermata Informazioni.
- *Perché una WebView?* Per usare MapLibre GL JS con satellite e 3D.
