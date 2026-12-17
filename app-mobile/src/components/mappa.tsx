import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';

import type { Avviso } from '@/data/avvisi';
import { CONFINE_VDA } from '@/data/confine-vda';
import { ICONE_PUNTI } from '@/data/icone-punti';
import type { PuntoAcqua } from '@/data/punti';
import { datiPerMappa } from '@/lib/sentieri';

// Punto di un sentiero toccato: i numeri dei sentieri che passano lì (dal più vicino) e le coordinate sulla linea.
export type ToccoSentiero = { numeri: number[]; lat: number; lon: number };

type Props = {
  punti: PuntoAcqua[];
  // Avvisi in corso: compaiono come quadratini arancioni con "!".
  avvisi: Avviso[];
  // Percorso a piedi da disegnare (coordinate [lon, lat]); null = nessun percorso.
  percorso: [number, number][] | null;
  onSelectAvviso: (id: string | null) => void;
  // Posizione dell'utente: quando cambia, la mappa si centra lì. null = nessuna posizione.
  posizione: { lat: number; lon: number } | null;
  // true durante la navigazione: la mappa segue l'utente da vicino invece di mostrare tutto il percorso.
  segui: boolean;
  // true = foto satellitari al posto della mappa disegnata.
  satellite: boolean;
  // true = rilievo 3D (montagne e edifici in prospettiva).
  rilievo: boolean;
  // true = sentieri ufficiali della Regione disegnati sopra la mappa.
  sentieri: boolean;
  // Tocco su un luogo della mappa di base (negozio, ristorante, rifugio...).
  onSelectLuogo: (luogo: { nome: string; classe?: string; sottoclasse?: string; lat: number; lon: number }) => void;
  // Chiamata quando si tocca un punto (id) o la mappa vuota (null).
  onSelect: (id: string | null) => void;
  // Pressione lunga in un punto qualsiasi della mappa: si può chiedere il percorso fin lì.
  onPressioneLunga: (posizione: { lat: number; lon: number }) => void;
  // Segnaposto blu sul punto scelto con la pressione lunga; null = nessuno.
  segnaposto: { lat: number; lon: number } | null;
  // Quando è true, il prossimo tocco sulla mappa sceglie la posizione di un nuovo punto.
  sceltaAttiva: boolean;
  // "sentiero" c'è solo se il tocco è su un sentiero visibile.
  onScelta: (posizione: { lat: number; lon: number }, sentiero: ToccoSentiero | null) => void;
  onSelectSentiero: (tocco: ToccoSentiero) => void;
  // Numero del sentiero da evidenziare; null = nessuno.
  sentieroScelto: number | null;
};

const COLORI = {
  potabile: '#1f9d55',
  non_potabile: '#d64545',
  non_verificato: '#8a94a0',
};

// La mappa è una pagina web (MapLibre GL JS + stile OpenFreeMap) mostrata in una WebView.
// I punti vengono scritti dentro la pagina; i tocchi tornano all'app con postMessage.
function creaHtml(punti: PuntoAcqua[], avvisi: Avviso[]) {
  const dati = JSON.stringify(punti).replace(/</g, '\\u003c');
  const datiAvvisi = JSON.stringify(avvisi).replace(/</g, '\\u003c');
  const colori = JSON.stringify(COLORI);
  const icone = JSON.stringify(ICONE_PUNTI);
  const confine = JSON.stringify(CONFINE_VDA);
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css">
<style>
  html, body, #mappa { margin: 0; height: 100%; }
  /* Con la pressione lunga il telefono non deve selezionare testo o aprire menu. */
  #mappa { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
  /* Tasti zoom alla stessa altezza del pulsante "Dove sono" (top: 60 in index.tsx; i 10px di margine sono già di MapLibre). */
  .maplibregl-ctrl-top-right { top: 50px; }
  .io { width: 18px; height: 18px; border-radius: 50%; background: #2563eb; border: 3px solid #fff; box-shadow: 0 0 0 6px rgba(37,99,235,.25); }
  .avv { width: 26px; height: 26px; border-radius: 6px; background: #f59e0b; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.5); color: #fff; font: bold 16px/20px sans-serif; text-align: center; }
  /* Segnaposto dei punti d'acqua (immagini PNG): 37x46 px, la punta in basso è la posizione esatta. */
  .icona { width: 37px; height: 46px; background-size: contain; background-repeat: no-repeat; cursor: pointer; }
  .grappolo { border-radius: 50%; background: #18395a; border: 4px solid #22d3ee; box-shadow: 0 0 0 2px #fff, 0 1px 6px 2px rgba(0,0,0,.45); color: #fff; font-weight: 700; font-family: sans-serif; display: flex; align-items: center; justify-content: center; box-sizing: border-box; cursor: pointer; }
  /* Legenda dei sentieri: si vede solo quando il livello è acceso. */
  #legenda { display: none; position: absolute; top: 60px; left: 10px; background: #fff; border-radius: 8px; padding: 6px 9px; font: 12px/18px sans-serif; color: #18395a; box-shadow: 0 1px 4px rgba(0,0,0,.3); }
  #legenda i { display: inline-block; width: 18px; height: 4px; border-radius: 2px; margin-right: 6px; vertical-align: middle; }
  .pin { width: 22px; height: 22px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.5); }
</style>
</head>
<body>
<div id="mappa"></div>
<div id="legenda"></div>
<script src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"></script>
<script>
  var PUNTI = ${dati};
  var AVVISI = ${datiAvvisi};
  var COLORI = ${colori};
  var ICONE = ${icone};
  var CONFINE = ${confine};
  function invia(messaggio) {
    window.ReactNativeWebView.postMessage(JSON.stringify(messaggio));
  }
  var map = new maplibregl.Map({
    container: 'mappa',
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [7.4, 45.7],
    zoom: 8.3
  });
  // Errori della mappa (es. tile che non si caricano): li mandiamo all'app, che li scrive nel Terminale di Expo.
  var erroriInviati = 0;
  map.on('error', function (e) {
    if (erroriInviati++ > 15) return;
    invia({ tipo: 'log', fonte: e && e.sourceId, testo: (e && e.error && e.error.message) || 'errore della mappa' });
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
  // Raggruppamento: i punti vicini si uniscono in un cerchio col numero (più punti = cerchio più grande).
  // MapLibre calcola i gruppi (sorgente GeoJSON con "cluster"); noi disegniamo i segnaposto come elementi HTML.
  var segnapunti = {};
  function creaPunto(pr, coord) {
    var el = document.createElement('div');
    var icona = ICONE[pr.tipo + '_' + pr.potabile];
    if (icona) {
      el.className = 'icona';
      el.style.backgroundImage = 'url(' + icona + ')';
    } else {
      // Tipo o stato sconosciuto: pallino colorato come prima.
      el.className = 'pin';
      el.style.background = COLORI[pr.potabile] || COLORI.non_verificato;
    }
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      invia({ tipo: 'seleziona', id: pr.id });
    });
    // anchor 'bottom': la punta del segnaposto sta sulle coordinate del punto.
    return new maplibregl.Marker({ element: el, anchor: icona ? 'bottom' : 'center' }).setLngLat(coord).addTo(map);
  }
  function creaGruppo(pr, coord) {
    var n = pr.point_count;
    var d = Math.round(Math.min(34 + Math.sqrt(n) * 7, 72));
    var el = document.createElement('div');
    el.className = 'grappolo';
    el.style.width = d + 'px';
    el.style.height = d + 'px';
    el.style.fontSize = (d > 56 ? 18 : 15) + 'px';
    el.textContent = String(n);
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      // Zoom necessario per "aprire" il gruppo.
      map.getSource('punti').getClusterExpansionZoom(pr.cluster_id).then(function (zoom) {
        map.easeTo({ center: coord, zoom: zoom + 0.5 });
      });
    });
    return new maplibregl.Marker({ element: el }).setLngLat(coord).addTo(map);
  }
  function aggiornaSegnapunti() {
    var nuovi = {};
    map.querySourceFeatures('punti').forEach(function (f) {
      var pr = f.properties;
      var chiave = pr.cluster ? 'g' + pr.cluster_id : 'p' + pr.id;
      if (nuovi[chiave]) return; // lo stesso elemento può comparire in più tessere della mappa
      nuovi[chiave] = segnapunti[chiave] || (pr.cluster ? creaGruppo(pr, f.geometry.coordinates.slice()) : creaPunto(pr, f.geometry.coordinates.slice()));
    });
    Object.keys(segnapunti).forEach(function (k) { if (!nuovi[k]) segnapunti[k].remove(); });
    segnapunti = nuovi;
  }
  map.on('load', function () {
    // Confine della Valle d'Aosta (contorno OpenStreetMap): linea blu tratteggiata su un bordo bianco, che la rende leggibile anche sul satellite.
    map.addSource('confine', {
      type: 'geojson',
      data: { type: 'Feature', geometry: { type: 'LineString', coordinates: CONFINE } }
    });
    map.addLayer({
      id: 'confine-bordo', type: 'line', source: 'confine',
      layout: { 'line-join': 'round' },
      paint: { 'line-color': '#ffffff', 'line-width': 5, 'line-opacity': 0.75 }
    });
    map.addLayer({
      id: 'confine-linea', type: 'line', source: 'confine',
      layout: { 'line-join': 'round' },
      paint: { 'line-color': '#18395a', 'line-width': 2.5, 'line-dasharray': [3, 2], 'line-opacity': 0.8 }
    });
    map.addSource('punti', {
      type: 'geojson',
      cluster: true,
      clusterRadius: 50,
      clusterMaxZoom: 16, // da zoom 17 in poi ogni punto è mostrato da solo
      data: {
        type: 'FeatureCollection',
        features: PUNTI.map(function (p) {
          return { type: 'Feature', properties: { id: p.id, tipo: p.tipo, potabile: p.potabile }, geometry: { type: 'Point', coordinates: [p.lon, p.lat] } };
        })
      }
    });
    // Livello invisibile: serve solo perché MapLibre carichi i dati della sorgente.
    map.addLayer({ id: 'punti-invisibile', type: 'circle', source: 'punti', paint: { 'circle-radius': 1, 'circle-opacity': 0 } });
    map.on('moveend', aggiornaSegnapunti);
    map.on('sourcedata', function (e) {
      if (e.sourceId === 'punti' && map.isSourceLoaded('punti')) aggiornaSegnapunti();
    });
    mappaPronta = true;
    applicaSentieri();
  });
  AVVISI.forEach(function (a) {
    var el = document.createElement('div');
    el.className = 'avv';
    el.textContent = '!';
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      invia({ tipo: 'avviso', id: a.id });
    });
    // Avviso messo proprio su un punto d'acqua: il simbolo va nell'angolo dell'icona, così si possono toccare entrambi.
    var suPunto = PUNTI.some(function (p) { return Math.abs(p.lat - a.lat) < 1e-6 && Math.abs(p.lon - a.lon) < 1e-6; });
    if (suPunto) el.style.zIndex = 1;
    new maplibregl.Marker({ element: el, offset: suPunto ? [20, -44] : [0, 0] }).setLngLat([a.lon, a.lat]).addTo(map);
  });
  // Modalità "scegli posizione": il tocco sulla mappa manda le coordinate all'app.
  var sceltaAttiva = false;
  var marcatoreScelta = null;
  function impostaScelta(attiva) {
    sceltaAttiva = attiva;
    if (!attiva && marcatoreScelta) { marcatoreScelta.remove(); marcatoreScelta = null; }
  }
  // Pressione lunga (mezzo secondo con un dito fermo): manda le coordinate all'app.
  var timerPressione = null, inizioPressione = null, ignoraClic = false;
  function annullaPressione() { clearTimeout(timerPressione); timerPressione = null; }
  map.on('touchstart', function (e) {
    annullaPressione();
    ignoraClic = false;
    // Non vale con due dita (zoom), sopra un segnaposto o mentre si sceglie dove aggiungere un punto.
    if (sceltaAttiva || e.points.length !== 1 || e.originalEvent.target.closest('.maplibregl-marker')) return;
    inizioPressione = e.point;
    timerPressione = setTimeout(function () {
      timerPressione = null;
      ignoraClic = true; // il "click" che arriva alzando il dito non deve chiudere la scheda appena aperta
      invia({ tipo: 'pressione-lunga', lat: e.lngLat.lat, lon: e.lngLat.lng });
    }, 500);
  });
  map.on('touchmove', function (e) {
    if (timerPressione && e.point.dist(inizioPressione) > 10) annullaPressione();
  });
  map.on('touchend', annullaPressione);
  map.on('touchcancel', annullaPressione);
  // Chiamata dall'app (injectJavaScript): mette il segnaposto sul punto scelto, o lo toglie se non riceve coordinate.
  var marcatoreLibero = null;
  function impostaSegnaposto(p) {
    if (marcatoreLibero) { marcatoreLibero.remove(); marcatoreLibero = null; }
    if (p) marcatoreLibero = new maplibregl.Marker({ color: '#2563eb' }).setLngLat([p.lon, p.lat]).addTo(map);
  }
  map.on('click', function (e) {
    if (ignoraClic) { ignoraClic = false; return; }
    if (sceltaAttiva) {
      if (marcatoreScelta) marcatoreScelta.remove();
      var el = document.createElement('div');
      el.className = 'pin';
      el.style.background = '#2563eb';
      marcatoreScelta = new maplibregl.Marker({ element: el }).setLngLat(e.lngLat).addTo(map);
      invia({ tipo: 'scelta', lat: e.lngLat.lat, lon: e.lngLat.lng, sentiero: sentieriVicini(e.point) });
    } else {
      // Tocco su un luogo della mappa di base (negozio, ristorante...)? Cerchiamo nel livello "poi" attorno al dito.
      var r = 14;
      var trovati = map.queryRenderedFeatures([[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]])
        .filter(function (f) { return f.sourceLayer === 'poi' && f.properties && f.properties.name; });
      if (trovati.length > 0) {
        var f = trovati[0];
        var c = f.geometry.type === 'Point' ? f.geometry.coordinates : [e.lngLat.lng, e.lngLat.lat];
        invia({ tipo: 'luogo', nome: f.properties.name, classe: f.properties['class'], sottoclasse: f.properties.subclass, lat: c[1], lon: c[0], proprieta: f.properties });
      } else {
        var sentiero = sentieriVicini(e.point);
        if (sentiero) invia({ tipo: 'sentiero', sentiero: sentiero });
        else invia({ tipo: 'deseleziona' });
      }
    }
  });

  // Chiamate dall'app (injectJavaScript): disegnano o tolgono la linea del percorso.
  function mostraPercorso(coords, adatta) {
    function disegna() {
      var dati = { type: 'Feature', geometry: { type: 'LineString', coordinates: coords } };
      if (map.getSource('percorso')) {
        map.getSource('percorso').setData(dati);
      } else {
        map.addSource('percorso', { type: 'geojson', data: dati });
        map.addLayer({
          id: 'percorso-linea', type: 'line', source: 'percorso',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#2563eb', 'line-width': 5, 'line-opacity': 0.85 }
        });
      }
      var limiti = new maplibregl.LngLatBounds(coords[0], coords[0]);
      coords.forEach(function (c) { limiti.extend(c); });
      if (adatta) map.fitBounds(limiti, { padding: 60, duration: 800 });
    }
    // mappaPronta e non isStyleLoaded(): quest'ultima torna false anche dopo, mentre si caricano i sentieri.
    if (mappaPronta) disegna(); else map.once('load', disegna);
  }
  function togliPercorso() {
    if (map.getLayer('percorso-linea')) map.removeLayer('percorso-linea');
    if (map.getSource('percorso')) map.removeSource('percorso');
  }

  // Chiamata dall'app (injectJavaScript): mette o toglie le foto satellitari.
  // Sotto c'è Sentinel-2 di EOX (tutta l'Italia, ma sfocata: circa 10 m per pixel, fino a zoom 14);
  // sopra le ortofoto nazionali AGEA 2022, 2023 e 2024 (molto più nitide, fino a zoom 18; trasparenti dove non coprono).
  // I livelli vanno sotto le scritte ma sopra strade e campi, così i nomi restano leggibili.
  var LIVELLI_SATELLITE = [
    { id: 'sat-sentinel', maxzoom: 14, attribution: 'EOxCloudless https://cloudless.eox.at by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2025)',
      url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg' },
    { id: 'sat-agea2022', maxzoom: 18, attribution: '© AGEA – Agenzia per le Erogazioni in Agricoltura (CC BY 4.0)',
      url: 'https://geoportale.agea.gov.it/image/rest/services/AgEA/Ortofoto_AgEA_2022/ImageServer/WMTS/tile/1.0.0/AgEA_Ortofoto_AgEA_2022/default/GoogleMapsCompatible/{z}/{y}/{x}' },
    { id: 'sat-agea2023', maxzoom: 18, attribution: '© AGEA – Agenzia per le Erogazioni in Agricoltura (CC BY 4.0)',
      url: 'https://geoportale.agea.gov.it/image/rest/services/AgEA/Ortofoto_AgEA_2023/ImageServer/WMTS/tile/1.0.0/AgEA_Ortofoto_AgEA_2023/default/GoogleMapsCompatible/{z}/{y}/{x}' },
    { id: 'sat-agea2024', maxzoom: 18, attribution: '© AGEA – Agenzia per le Erogazioni in Agricoltura (CC BY 4.0)',
      url: 'https://geoportale.agea.gov.it/image/rest/services/AgEA/Ortofoto_AgEA_2024/ImageServer/WMTS/tile/1.0.0/AgEA_Ortofoto_AgEA_2024/default/GoogleMapsCompatible/{z}/{y}/{x}' }
  ];
  // Stato desiderato: i pulsanti cambiano solo queste due variabili, poi applicaStato() allinea la mappa.
  // I livelli si creano UNA volta e poi si mostrano/nascondono (ricrearli a ogni tocco faceva lag).
  var voglioSatellite = false, voglio3D = false, inAttesa = false, satelliteCreato = false;
  function creaSatellite() {
    if (satelliteCreato) return;
    var primaScritte;
    map.getStyle().layers.forEach(function (l) { if (!primaScritte && l.type === 'symbol') primaScritte = l.id; });
    // Se i sentieri ci sono già, il satellite va sotto di loro, altrimenti li coprirebbe.
    if (map.getLayer('sentieri-bordo')) primaScritte = 'sentieri-bordo';
    LIVELLI_SATELLITE.forEach(function (l) {
      // Le ortofoto AGEA non esistono a zoom bassi (il server risponde 400): non le chiediamo sotto zoom 12.
      var minzoom = l.id === 'sat-sentinel' ? 0 : 12;
      map.addSource(l.id, { type: 'raster', tiles: [l.url], tileSize: 256, minzoom: minzoom, maxzoom: l.maxzoom, attribution: l.attribution });
      map.addLayer({ id: l.id, type: 'raster', source: l.id, layout: { visibility: 'none' } }, primaScritte);
    });
    satelliteCreato = true;
    invia({ tipo: 'log', fonte: 'satellite', testo: 'livelli creati, prima di: ' + primaScritte });
  }
  function applicaStato() {
    if (voglioSatellite) creaSatellite();
    if (satelliteCreato) {
      LIVELLI_SATELLITE.forEach(function (l) {
        map.setLayoutProperty(l.id, 'visibility', voglioSatellite ? 'visible' : 'none');
      });
    }
    if (voglio3D) {
      if (!map.getSource('rilievo')) {
        map.addSource('rilievo', {
          type: 'raster-dem',
          tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
          encoding: 'terrarium',
          tileSize: 256,
          maxzoom: 15,
          attribution: 'Quote: Mapzen / Tilezen Terrain Tiles; Europe terrain data produced using Copernicus data and information funded by the European Union - EU-DEM layers'
        });
      }
      map.setTerrain({ source: 'rilievo', exaggeration: 1.3 });
      map.easeTo({ pitch: 55, duration: 800 });
    } else {
      if (map.getTerrain()) map.setTerrain(null);
      if (map.getPitch() > 0) map.easeTo({ pitch: 0, bearing: 0, duration: 600 });
    }
  }
  // Se lo stile sta ancora caricando aspettiamo 'idle', ma una sola volta: tocchi ripetuti non si accumulano.
  function richiediStato() {
    if (mappaPronta) { applicaStato(); return; }
    if (inAttesa) return;
    inAttesa = true;
    map.once('idle', function () { inAttesa = false; applicaStato(); });
  }
  // Chiamata dall'app (injectJavaScript): mette o toglie le foto satellitari.
  function impostaSatellite(attivo) { voglioSatellite = !!attivo; richiediStato(); }
  // Chiamata dall'app (injectJavaScript): rilievo 3D. Le quote vengono da Terrain Tiles (AWS Open Data, dati Mapzen/Tilezen).
  function imposta3D(attivo) { voglio3D = !!attivo; richiediStato(); }

  // Sentieri ufficiali della Regione, colorati per difficoltà (scala CAI).
  var DIFFICOLTA = [
    { sigla: 'T', nome: 'Turistico', colore: '#1f9d55' },
    { sigla: 'E', nome: 'Escursionistico', colore: '#e07b00' },
    { sigla: 'EE', nome: 'Esperti', colore: '#d00000' },
    { sigla: 'EEA', nome: 'Esperti attrezzati', colore: '#111111' }
  ];
  var LIVELLI_SENTIERI = ['sentieri-bordo', 'sentieri-scelto', 'sentieri-linea', 'sentieri-numero'];
  var voglioSentieri = false, mappaPronta = false, datiSentieri = null, sentieroScelto = -1;
  // Le linee arrivano compresse ("encoded polyline", vedi strumenti/sentieri_geojson.py): qui tornano coordinate.
  function decodifica(testo) {
    var coordinate = [], i = 0, lat = 0, lon = 0;
    function differenza() {
      var valore = 0, spostamento = 0, b;
      do { b = testo.charCodeAt(i++) - 63; valore |= (b & 31) << spostamento; spostamento += 5; } while (b >= 32);
      return valore & 1 ? ~(valore >> 1) : valore >> 1;
    }
    while (i < testo.length) { lat += differenza(); lon += differenza(); coordinate.push([lon / 1e5, lat / 1e5]); }
    return coordinate;
  }
  function creaSentieri() {
    var sigle = DIFFICOLTA.map(function (d) { return d.sigla; });
    var colore = ['match', ['get', 'difficolta']];
    DIFFICOLTA.forEach(function (d) { colore.push(d.sigla, d.colore); });
    colore.push('#7a8590'); // difficoltà non indicata
    map.addSource('sentieri', {
      type: 'geojson',
      attribution: "Dati forniti dalla Struttura Forestazione e Sentieristica della Regione Autonoma Valle d'Aosta (CC BY 4.0, linee semplificate)",
      data: {
        type: 'FeatureCollection',
        features: datiSentieri.map(function (s, numero) {
          // "ordine": dove due sentieri si sovrappongono si vede il colore di quello più difficile.
          return { type: 'Feature', properties: { numero: numero, segnavia: s[0] || '', difficolta: s[1] || '', ordine: sigle.indexOf(s[1]) }, geometry: { type: 'LineString', coordinates: decodifica(s[2]) } };
        })
      }
    });
    var primaScritte;
    map.getStyle().layers.forEach(function (l) { if (!primaScritte && l.type === 'symbol') primaScritte = l.id; });
    var forma = { 'line-join': 'round', 'line-cap': 'round' };
    // Bordo bianco sotto la linea: così si legge anche sopra le foto satellitari.
    map.addLayer({ id: 'sentieri-bordo', type: 'line', source: 'sentieri', layout: forma,
      paint: { 'line-color': '#ffffff', 'line-opacity': 0.8, 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 1.5, 12, 4, 16, 7] } }, primaScritte);
    // Alone giallo sotto il sentiero scelto.
    map.addLayer({ id: 'sentieri-scelto', type: 'line', source: 'sentieri', layout: forma, filter: ['==', ['get', 'numero'], sentieroScelto],
      paint: { 'line-color': '#facc15', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 6, 12, 10, 16, 14] } }, primaScritte);
    map.addLayer({ id: 'sentieri-linea', type: 'line', source: 'sentieri',
      layout: { 'line-join': 'round', 'line-cap': 'round', 'line-sort-key': ['get', 'ordine'] },
      paint: { 'line-color': colore, 'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.8, 12, 2.2, 16, 4] } }, primaScritte);
    map.addLayer({ id: 'sentieri-numero', type: 'symbol', source: 'sentieri', minzoom: 12, filter: ['!=', ['get', 'segnavia'], ''],
      layout: { 'symbol-placement': 'line', 'symbol-spacing': 300, 'text-field': ['get', 'segnavia'], 'text-font': ['Noto Sans Bold'], 'text-size': 12 },
      paint: { 'text-color': '#18395a', 'text-halo-color': '#ffffff', 'text-halo-width': 2 } }, 'confine-linea');
  }
  function applicaSentieri() {
    if (!mappaPronta) return; // ci riprova da sola al termine del caricamento
    if (voglioSentieri && !datiSentieri) { invia({ tipo: 'servono-sentieri' }); return; }
    if (voglioSentieri && !map.getSource('sentieri')) creaSentieri();
    if (map.getSource('sentieri')) {
      LIVELLI_SENTIERI.forEach(function (id) { map.setLayoutProperty(id, 'visibility', voglioSentieri ? 'visible' : 'none'); });
    }
    var legenda = document.getElementById('legenda');
    legenda.innerHTML = DIFFICOLTA.map(function (d) { return '<div><i style="background:' + d.colore + '"></i>' + d.sigla + ' - ' + d.nome + '</div>'; }).join('');
    legenda.style.display = voglioSentieri ? 'block' : 'none';
  }
  // Cerca i sentieri sotto il dito (entro 14 px). Restituisce i loro numeri, dal più vicino, e il punto esatto sulla linea del primo.
  function sentieriVicini(punto) {
    if (!voglioSentieri || !map.getLayer('sentieri-linea')) return null;
    var r = 14, visti = {}, trovati = [];
    map.queryRenderedFeatures([[punto.x - r, punto.y - r], [punto.x + r, punto.y + r]], { layers: ['sentieri-linea'] }).forEach(function (f) {
      var n = f.properties.numero;
      if (visti[n]) return; // lo stesso sentiero può comparire in più tessere
      visti[n] = true;
      var migliore = { numero: n, distanza: Infinity, x: 0, y: 0 }, prima = null;
      decodifica(datiSentieri[n][2]).forEach(function (c) {
        var q = map.project(c);
        if (prima) {
          var dx = q.x - prima.x, dy = q.y - prima.y, quadrato = dx * dx + dy * dy;
          var t = quadrato === 0 ? 0 : Math.max(0, Math.min(1, ((punto.x - prima.x) * dx + (punto.y - prima.y) * dy) / quadrato));
          var x = prima.x + t * dx, y = prima.y + t * dy, d = Math.hypot(punto.x - x, punto.y - y);
          if (d < migliore.distanza) migliore = { numero: n, distanza: d, x: x, y: y };
        }
        prima = q;
      });
      trovati.push(migliore);
    });
    if (trovati.length === 0) return null;
    trovati.sort(function (a, b) { return a.distanza - b.distanza; });
    var dove = map.unproject([trovati[0].x, trovati[0].y]);
    return { numeri: trovati.slice(0, 6).map(function (s) { return s.numero; }), lat: dove.lat, lon: dove.lng };
  }
  // Chiamata dall'app (injectJavaScript): evidenzia un sentiero; -1 = nessuno.
  function evidenziaSentiero(numero) {
    sentieroScelto = numero;
    if (map.getLayer('sentieri-scelto')) map.setFilter('sentieri-scelto', ['==', ['get', 'numero'], numero]);
  }
  // Chiamata dall'app (injectJavaScript): mostra o nasconde i sentieri.
  function impostaSentieri(attivo) { voglioSentieri = !!attivo; applicaSentieri(); }
  // Chiamata dall'app in risposta a 'servono-sentieri': i dati arrivano una volta sola.
  function riceviSentieri(dati) { datiSentieri = dati; applicaSentieri(); }

  // Chiamata dall'app (injectJavaScript): mostra il pallino blu e porta la mappa lì.
  var marcatoreUtente = null;
  function centraSu(lat, lon, segui) {
    if (!marcatoreUtente) {
      var el = document.createElement('div');
      el.className = 'io';
      marcatoreUtente = new maplibregl.Marker({ element: el }).setLngLat([lon, lat]).addTo(map);
    } else {
      marcatoreUtente.setLngLat([lon, lat]);
    }
    if (segui) map.easeTo({ center: [lon, lat], zoom: Math.max(map.getZoom(), 16.5), duration: 700 });
    else map.flyTo({ center: [lon, lat], zoom: 14 });
  }
</script>
</body>
</html>`;
}

export function Mappa({ punti, avvisi, percorso, posizione, segui, satellite, rilievo, sentieri, onSelectLuogo, onSelect, onSelectAvviso, onPressioneLunga, segnaposto, sceltaAttiva, onScelta, onSelectSentiero, sentieroScelto }: Props) {
  const html = useMemo(() => creaHtml(punti, avvisi), [punti, avvisi]);
  const webviewRef = useRef<WebView>(null);

  // Quando arriva una nuova posizione, mandiamo un comando alla pagina della mappa.
  useEffect(() => {
    if (!posizione) return;
    webviewRef.current?.injectJavaScript(
      `if (typeof centraSu === 'function') { centraSu(${posizione.lat}, ${posizione.lon}, ${segui}); } true;`
    );
  }, [posizione]);

  // Disegna il percorso a piedi (o lo toglie quando è null).
  useEffect(() => {
    if (percorso && percorso.length > 1) {
      webviewRef.current?.injectJavaScript(`if (typeof mostraPercorso === 'function') { mostraPercorso(${JSON.stringify(percorso)}, ${!segui}); } true;`);
    } else {
      webviewRef.current?.injectJavaScript(`if (typeof togliPercorso === 'function') { togliPercorso(); } true;`);
    }
  }, [percorso, html]);

  // Foto satellitari accese o spente (si rimettono anche quando la pagina della mappa si ricarica).
  useEffect(() => {
    webviewRef.current?.injectJavaScript(`if (typeof impostaSatellite === 'function') { impostaSatellite(${satellite}); } true;`);
  }, [satellite, html]);

  // Rilievo 3D acceso o spento.
  useEffect(() => {
    webviewRef.current?.injectJavaScript(`if (typeof imposta3D === 'function') { imposta3D(${rilievo}); } true;`);
  }, [rilievo, html]);

  // Sentieri accesi o spenti. Si richiama anche a fine caricamento, perché la pagina riparte da zero quando cambiano i punti.
  function aggiornaSentieri() {
    webviewRef.current?.injectJavaScript(`if (typeof impostaSentieri === 'function') { impostaSentieri(${sentieri}); } true;`);
  }
  useEffect(aggiornaSentieri, [sentieri]);

  // Sentiero evidenziato.
  function aggiornaSentieroScelto() {
    webviewRef.current?.injectJavaScript(`if (typeof evidenziaSentiero === 'function') { evidenziaSentiero(${sentieroScelto ?? -1}); } true;`);
  }
  useEffect(aggiornaSentieroScelto, [sentieroScelto]);

  // Segnaposto del punto scelto con la pressione lunga.
  function aggiornaSegnaposto() {
    const p = segnaposto ? JSON.stringify({ lat: segnaposto.lat, lon: segnaposto.lon }) : 'null';
    webviewRef.current?.injectJavaScript(`if (typeof impostaSegnaposto === 'function') { impostaSegnaposto(${p}); } true;`);
  }
  useEffect(aggiornaSegnaposto, [segnaposto?.lat, segnaposto?.lon]);

  // Attiva o spegne la modalità "scegli posizione" dentro la pagina della mappa.
  useEffect(() => {
    webviewRef.current?.injectJavaScript(
      `if (typeof impostaScelta === 'function') { impostaScelta(${sceltaAttiva}); } true;`
    );
  }, [sceltaAttiva]);

  function gestisciMessaggio(evento: WebViewMessageEvent) {
    try {
      const msg = JSON.parse(evento.nativeEvent.data);
      if (msg.tipo === 'seleziona') onSelect(msg.id);
      else if (msg.tipo === 'avviso') onSelectAvviso(msg.id);
      else if (msg.tipo === 'deseleziona') onSelect(null);
      else if (msg.tipo === 'pressione-lunga') onPressioneLunga({ lat: msg.lat, lon: msg.lon });
      else if (msg.tipo === 'scelta') onScelta({ lat: msg.lat, lon: msg.lon }, msg.sentiero ?? null);
      else if (msg.tipo === 'sentiero') onSelectSentiero(msg.sentiero);
      else if (msg.tipo === 'servono-sentieri') {
        webviewRef.current?.injectJavaScript(`riceviSentieri(${JSON.stringify(datiPerMappa())}); true;`);
      } else if (msg.tipo === 'luogo') {
        // Le proprietà complete le scriviamo nel Terminale di Expo per vedere quali dati offre la mappa.
        console.log('[mappa] luogo', JSON.stringify(msg.proprieta));
        onSelectLuogo({ nome: msg.nome, classe: msg.classe, sottoclasse: msg.sottoclasse, lat: msg.lat, lon: msg.lon });
      } else if (msg.tipo === 'log') console.log('[mappa]', msg.fonte ?? '', msg.testo);
    } catch {
      // Messaggio non valido: lo ignoriamo.
    }
  }

  return (
    <WebView
      ref={webviewRef}
      style={styles.mappa}
      originWhitelist={['*']}
      source={{ html }}
      onMessage={gestisciMessaggio}
      onLoadEnd={() => {
        aggiornaSentieri();
        aggiornaSegnaposto();
        aggiornaSentieroScelto();
      }}
    />
  );
}

const styles = StyleSheet.create({
  mappa: { flex: 1 },
});
