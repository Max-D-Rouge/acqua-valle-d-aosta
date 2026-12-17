"""Crea il confine della Valle d'Aosta per l'app e per il database, dal contorno di OpenStreetMap.

Uso (dalla cartella ProgettoFontane):
    python3 strumenti/scarica_confine_osm.py   # solo per aggiornare il contorno (serve internet)
    python3 strumenti/confine_vda.py

Legge dati-confine/confine_osm.geojson e scrive app-mobile/src/data/confine-vda.ts e
database/17_confine_dettagliato.sql: cosi' i due contorni sono sempre uguali.
"""
import json
from pathlib import Path

DECIMALI = 5  # circa 1 metro
RADICE = Path(__file__).resolve().parent.parent

contorno = json.loads((RADICE / "dati-confine/confine_osm.geojson").read_text(encoding="utf-8"))
assert contorno["geometry"]["type"] == "Polygon" and len(contorno["geometry"]["coordinates"]) == 1
DATA = contorno["properties"]["scaricato_il"]

punti = []
for lon, lat in contorno["geometry"]["coordinates"][0]:
    p = (round(lon, DECIMALI), round(lat, DECIMALI))
    if not punti or punti[-1] != p:
        punti.append(p)
assert punti[0] == punti[-1], "il contorno deve essere chiuso"

ts = f"""// File creato da strumenti/confine_vda.py: non modificarlo a mano.
// Confine della Valle d'Aosta, contorno completo ({len(punti)} punti, coordinate con {DECIMALI} decimali, circa 1 m).
// Fonte: © OpenStreetMap contributors (licenza ODbL), relazione 45155, scaricato il {DATA}.
// Non è un'indicazione legale: il tracciato è disegnato dai volontari di OpenStreetMap. Formato [longitudine, latitudine].
export const CONFINE_VDA: [number, number][] = {json.dumps(punti, separators=(',', ':'))};
"""
(RADICE / "app-mobile/src/data/confine-vda.ts").write_text(ts, encoding="utf-8")

wkt = ",".join(f"{lon} {lat}" for lon, lat in punti)
sql = f"""-- Confine della Valle d'Aosta DETTAGLIATO ({len(punti)} punti) al posto di quello semplificato del file 15 (decisioni D46 e D47).
-- Da incollare nel "SQL Editor" di Supabase ed eseguire DOPO il file 15. Si può rieseguire senza danni.
-- File creato da strumenti/confine_vda.py: stesso contorno di app-mobile/src/data/confine-vda.ts.
-- Dati © OpenStreetMap contributors (ODbL), relazione 45155, scaricati il {DATA}. Non è un'indicazione legale.

-- Tutto o niente: se un controllo fallisce, resta valido il confine di prima.
begin;

-- 1) Stessa funzione del file 15 con il nuovo contorno. I vincoli su punti e avvisi la usano già: non vanno ricreati.
create or replace function public.dentro_valle_daosta(lat double precision, lon double precision)
returns boolean
language sql
immutable
set search_path = public, extensions
as $$
  select st_covers(
    st_geomfromtext('POLYGON(({wkt}))', 4326),
    st_setsrid(st_makepoint(lon, lat), 4326)
  );
$$;

-- 2) Cambiare la funzione NON ricontrolla i dati già salvati: lo facciamo qui. Se qualcosa è fuori, si ferma ed elenca cosa.
do $$
declare
  elenco text;
begin
  select string_agg(riga, E'\\n') into elenco from (
    select 'punto "' || nome || '" (' || lat || ', ' || lon || ')' as riga
      from public.punti where not public.dentro_valle_daosta(lat, lon)
    union all
    select 'avviso ' || id || ' (' || lat || ', ' || lon || ')'
      from public.avvisi where not public.dentro_valle_daosta(lat, lon)
  ) fuori;
  if elenco is not null then
    raise exception E'Fuori dal confine dettagliato, niente è stato cambiato:\\n%', elenco;
  end if;
end;
$$;

commit;
"""
(RADICE / "database/17_confine_dettagliato.sql").write_text(sql, encoding="utf-8")
print(len(punti), "punti scritti")
