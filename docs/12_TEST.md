# 12 - Test

> Documento di studio e registro. Dice **solo ciò che è stato davvero provato**, con data e chi. Aggiornare a ogni prova. Per le istruzioni del progetto una funzione è completa solo se: codice, eseguibile, test fatto, risultato verificato, documentazione, problemi registrati, commit.

## Cos'è
Un test è una prova che una funzione faccia ciò che deve. Ne usiamo tre tipi: **controllo dei tipi** (`tsc`), **prove SQL** nel database e **prove a mano** sul telefono. Non abbiamo test automatici dell'app (nessun framework di test): è un limite dichiarato.

## Come si eseguono
- **Tipi**: da `app-mobile`, `npx tsc --noEmit`. Stato atteso oggi: **2 errori già noti** (`components/app-tabs.web.tsx`, `components/mappa.tsx` riga ~364, tipi della WebView). Qualunque errore in più è nuovo.
- **Prove SQL**: si incolla il file di `database/prove/` nel "SQL Editor" di Supabase. Le prove usano utenti finti e **annullano tutto** (nulla viene salvato); il risultato appare come messaggio di errore "RISULTATO DELLA PROVA", ed è voluto.
- **Prove a mano**: si apre l'app sul telefono e si ripete il caso.

## Registro delle prove
| Data | Cosa | Chi/dove | Esito |
|---|---|---|---|
| 2026-11-16 | Blocchi e valutazione delle segnalazioni (`prove/14_prova_blocchi.sql`): 1a, 1b, 2, 3a, 3b, 3c, 4, 5a, 5b | Max, Supabase | 9/9 superati; rieseguita dopo il file 15 con lo stesso esito |
| 2026-11-16 | Confine vero (`prove/15_prova_confine.sql`): 14 località (Aosta, Courmayeur, Cogne, Gressoney, Morgex, Pont-Saint-Martin, Cervinia dentro; Ivrea, Biella, Torino, Ceresole, Chamonix, Martigny, Zermatt fuori) | Max, Supabase | 14/14 corrette; attesi calcolati in Python con un altro metodo |
| 2026-11-16 | Avviso statale con percorso alternativo (D36) | Max, telefono | "funziona"; non dettagliato quali percorsi |
| 2026-11-16 | Colori in `Palette` (D39) | Max, telefono | "funziona", aspetto invariato |
| 2026-11-16 | Linea del confine sulla mappa dopo il merge | Max, telefono | visibile |
| 2026-11-16 | Confine nell'app (Mayo) | Mayo, iPhone | funziona, secondo il suo messaggio |
| 2026-11-16 | Controllo tipi dopo il merge di `dev-studente-B` | Claude | nessun errore nuovo (restano i 2 noti) |
| 2026-11-12/16 | Mappa: satellite, 3D, icone, raggruppamento, segnalazione foto | Max, telefono | "funziona tutto"; Max ha segnalato lag nel cambio satellite/3D, poi corretto con livelli creati una volta; non dettagliato altro |
| 2026-12-17 | Voti anonimi e timbri (`prove/18_19_prova_voti_e_timbri.sql`) | Claude, PostgreSQL locale con Supabase simulato | 14/14; da rieseguire su Supabase |

## Cosa NON è stato provato
- **Traguardi e passaporto (D49, D50)**: visti solo in un browser con dati finti; fotocamera, caricamento della foto privata e lettura dal telefono non provati.
- **Android**: mai provato da noi.
- **Email di avviso** (PS-002): non affidabili; script da pubblicare di nuovo con "nuova versione" e log da leggere.
- **Messaggi di blocco nell'app** (utente bloccato) e gli avvisi sul telefono: provato solo il database.
- **Aggiunta di un punto fuori confine dall'app**: non provata (solo database).
- **Confine dettagliato (D47)**: Max riferisce "fatto" per Supabase e telefono (2026-12-17), senza dettagli; aggiunta di un punto vicino al bordo non provata. Al computer (Claude, 2026-12-17), 3000 punti a 5, 20 e 50 m dal contorno OpenStreetMap: 17 errori per l'arrotondamento delle coordinate. Misura quanto app e database seguono OpenStreetMap, non quanto OpenStreetMap segue il confine legale.
- **EXIF delle foto** rimosso: non verificato su un file caricato.
- **Limiti di ORS** e comportamento con molte richieste: non provati.
- **Prove SQL per le tabelle 01-13**: non scritte (usate dall'app ma senza test sistematico).
- Il flusso completo di segnalazione fino al blocco con persone vere: solo con utenti finti.

## Cosa dobbiamo sapere spiegare
1. Differenza tra tipi, prova SQL e prova a mano, e cosa dimostra ciascuna.
2. Perché le prove SQL si annullano da sole (si possono ripetere senza sporcare i dati).
3. Perché dichiariamo ciò che non è provato.
4. Perché non abbiamo test automatici e cosa aggiungeremmo (es. test su `dentroValleDAosta`, `distanzaM`).

## Domande possibili
- *Come sapete che il confine funziona?* 14 località provate, risultati confrontati con un altro metodo; poi 3000 punti vicini al bordo, al computer (D47).
- *Perché 2 errori di tipi?* Sono noti, legati ai tipi della WebView e di un file web del modello iniziale; l'app funziona.
- *Quali test avete fatto su Android?* Nessuno.
