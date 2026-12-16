# 09 - Gestione dei punti

> Documento di studio. Stato al 2026-11-16. Decisioni: D27, D30, D31, D37, D38.

## Cos'è
Un **punto** è un luogo dove si può bere acqua (fontana, fontanella, sorgente, punto di una struttura, altro). Si può aggiungere, vedere, votare e segnalare.

## Perché serve
È la funzione centrale dell'app. Deve essere rapida e correggibile dalla comunità, senza moderatori sempre presenti.

## Come funziona
- **Dati di un punto**: nome, comune, frazione, tipo, coordinate, potabile (sì/no/non verificato), stato, bottiglia, accesso (strada/sentiero/entrambi), carrozzina, stagionalità, descrizione, autore. Quasi tutto ha un valore predefinito "non so", così l'inserimento resta rapido.
- **Aggiungere**: serve essere collegati e non bloccati. Si sceglie il posto sulla mappa; comune e frazione si leggono con Nominatim; il punto deve essere dentro il confine (`lib/confini.ts` nell'app, `dentro_valle_daosta` nel database).
- **Votare** (6 domande: stato, potabilità, bottiglia, accesso, carrozzina, stagionalità): un voto per utente e domanda, modificabile. Con **3 voti uguali** il dato del punto cambia e resta in un registro (D30).
- **Avvisi** temporanei (sentiero chiuso, manutenzione, acqua torbida, pericolo, altro): durano 48 ore, e al massimo 3 giorni.
- **Segnalare** un punto o un utente (con avviso via email agli admin, non ancora affidabile: PS-002).
- **Blocco** (D37): un utente segnalato viene bloccato per 1 mese con 3 segnalazioni confermate da 3 persone diverse; un segnalante con 3 respinte contro lo stesso account. Un utente bloccato vede la mappa ma non scrive.
- **Account eliminato**: i punti restano, senza autore, e l'app mostra l'avviso "da controllare".

## Nel nostro progetto (file)
`components/form-punto.tsx`, `scheda-punto.tsx`, `form-avviso.tsx`, `scheda-avviso.tsx`, `segnala-*.tsx`, `hooks/use-punti.ts`, `use-avvisi.ts`, `use-blocco.ts`, e i file SQL 01-06, 10, 12-15.

## Chi può usare l'app
Alla registrazione l'utente dichiara di avere almeno 14 anni (D40, solo dichiarazione: non verificata né salvata). Non ci sono funzioni di contatto tra utenti. Restano testo libero, nome utente pubblico e foto (vedi i limiti in D40).

## Limiti conosciuti
- Con 3 account falsi si può cambiare lo stato di un punto (D30); chi è bloccato può aggirare il blocco con un nuovo account (D37).
- I voti non scadono: un dato cambiato da voti vecchi può restare sbagliato.
- Le segnalazioni delle foto non contano per i blocchi.
- Dall'app nessuno può modificare o cancellare un punto: nel database esistono solo le regole di lettura e di inserimento per `punti` (controllato nei file SQL). Gli errori si correggono con i voti o dal pannello di Supabase.

## Cosa dobbiamo sapere spiegare
1. Il percorso completo di un punto: aggiunta → voti → cambio dato → registro.
2. Perché il controllo del confine sta anche nel database.
3. Il flusso di una segnalazione fino al blocco.
4. I limiti di sicurezza che conosciamo e perché li accettiamo.

## Domande possibili
- *Perché 3 voti?* È la soglia scelta da Max il 26/10; rapida ma resistente al singolo errore.
- *Come evitate abusi?* Limiti (voti, foto, scadenza avvisi), blocchi, valutazione admin; non siamo al riparo da account falsi.
