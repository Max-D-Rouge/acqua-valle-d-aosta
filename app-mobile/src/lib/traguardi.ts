import type { NomeIcona } from '@/components/icona';

// Cosa si conta per ogni traguardo. Verifiche = fontane DIVERSE su cui l'utente ha votato, non numero di risposte.
export type Conteggi = { punti: number; verifiche: number };

export type Traguardo = {
  id: string;
  nome: string;
  icona: NomeIcona;
  conta: keyof Conteggi;
  soglia: number;
  descrizione: string;
};

// Per aggiungere un traguardo basta una riga qui.
export const TRAGUARDI: Traguardo[] = [
  { id: 'prima_goccia', nome: 'Prima goccia', icona: 'goccia', conta: 'punti', soglia: 1, descrizione: "Aggiungi il tuo primo punto d'acqua" },
  { id: 'sentinella', nome: 'Sentinella', icona: 'scudo', conta: 'verifiche', soglia: 10, descrizione: 'Verifica 10 fontane diverse' },
];
