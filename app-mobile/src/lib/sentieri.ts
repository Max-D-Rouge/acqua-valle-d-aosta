// Sentieri ufficiali della Regione (file creato da strumenti/sentieri_geojson.py).
// Dati forniti dalla Struttura Forestazione e Sentieristica della Regione Autonoma Valle d'Aosta, CC BY 4.0.

export type Sentiero = {
  segnavia: string | null;
  difficolta: string | null;
  nome: string;
  lunghezzaM: number;
  // Tempi e quote possono mancare nei dati della Regione.
  minutiAndata: number | null;
  minutiRitorno: number | null;
  quotaPartenza: number | null;
  quotaArrivo: number | null;
  periodo: string | null;
};

type Riga = [string | null, string | null, string, string, number, number | null, number | null, number | null, number | null, string | null];

// require qui e non in cima al file: i dati (circa 0,6 MB) si leggono solo se si accendono i sentieri.
function righe(): Riga[] {
  return require('@/data/sentieri-vda.json');
}

// Solo ciò che serve a disegnare: segnavia, difficoltà e linea compressa.
export function datiPerMappa() {
  return righe().map((r) => [r[0], r[1], r[2]]);
}

// "numero" = posizione del sentiero nel file: è lo stesso numero che usa la pagina della mappa.
export function leggiSentiero(numero: number): Sentiero | null {
  const r = righe()[numero];
  if (!r) return null;
  return { segnavia: r[0], difficolta: r[1], nome: r[3], lunghezzaM: r[4], minutiAndata: r[5], minutiRitorno: r[6], quotaPartenza: r[7], quotaArrivo: r[8], periodo: r[9] };
}
