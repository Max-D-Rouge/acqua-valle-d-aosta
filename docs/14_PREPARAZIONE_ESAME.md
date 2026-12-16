# 14 - Preparazione all'esposizione

> BOZZA al 2026-11-16: il progetto non è finito. Le risposte sono basate su ciò che è stato **realmente** fatto e provato (vedi `12_TEST.md`). Non dire mai che una funzione è provata se non lo è. Da rivedere prima dell'esposizione. La divisione tra i due studenti è una **proposta**, da decidere insieme.

## 1. Spiegazione generale (2 minuti)
AcquaVDA è un'app per telefono che mostra su una mappa i punti dove si può bere acqua in Valle d'Aosta (fontane, sorgenti...). Gli utenti registrati aggiungono punti, li verificano con i voti ("alla Waze"), segnalano avvisi (sentiero chiuso, manutenzione), caricano foto e chiedono un percorso a piedi o in auto. I dati sono dentro Supabase; la mappa usa dati OpenStreetMap.

## 2. Spiegazione tecnica (4-5 minuti)
App in **React Native + Expo + TypeScript**; mappa **MapLibre** in una WebView con dati **OpenStreetMap**; **Supabase** (PostgreSQL, login, file); la sicurezza sta nelle regole del database (RLS, vincoli, trigger). Servizi esterni: OpenFreeMap, ORS, Nominatim, satellite EOX/AGEA. Documenti da avere sotto mano: `02_ARCHITETTURA`, `03_DATABASE`, `06_MAPPA_OSM`, `DECISIONI_TECNICHE`.

## 3. Divisione proposta
| Parte | Chi (proposta) | Perché |
|---|---|---|
| Idea, requisiti, funzioni dell'app | Max | proposta |
| Database, regole di sicurezza, blocchi | Max | ha eseguito i file SQL e le prove |
| Mappa, confine, dati ISTAT, test su dispositivi | Mayo | ha preparato il confine ISTAT |
| Git e collaborazione, problemi e decisioni | entrambi | |
Da concordare: ognuno deve saper spiegare anche la parte dell'altro in modo semplice.

## 4. Parti di codice da saper spiegare
- `lib/supabase.ts`: come l'app si collega a Supabase.
- `hooks/use-punti.ts`: lettura dei punti.
- `database/04_segnalazioni.sql` e `05`: trigger dei 3 voti.
- `database/14_ban_e_valutazione_segnalazioni.sql`: blocchi.
- `database/15_confine_vero_postgis.sql` + `lib/confini.ts`: confine nel database e nell'app.
- `lib/percorso.ts`: percorso, statale, alternativa.
- `lib/foto.ts`: controllo area, riduzione, caricamento.
- `components/mappa.tsx`: WebView, clustering, satellite/3D.

## 5. Domande del professore e risposte (basate sul progetto)
1. **Perché Supabase e non un server vostro?** Meno cose da mantenere: offre database, login e file; la sicurezza sta nelle regole del database (D28/D29).
2. **Come proteggete i dati?** RLS: senza regola esplicita nessuno legge o scrive; scrittura solo per utenti collegati e non bloccati; segnalazioni leggibili solo dagli admin. Limiti noti: account falsi (D30), blocco aggirabile con nuovo account (D37).
3. **Dove sono le password?** In Supabase Auth, cifrate; noi non le vediamo (vedi `07_AUTENTICAZIONE`).
4. **Cos'è la RLS? Un esempio.** Regole per riga; es. "ognuno rimuove i propri avvisi".
5. **Come funziona la verifica dei punti?** 6 domande, un voto per utente, con 3 voti uguali il dato cambia (trigger) e resta in un registro.
6. **Come sapete che un punto è in Valle d'Aosta?** Contorno ISTAT semplificato a 100 m, controllato nell'app e nel database con PostGIS; può differire fino a circa 100 m e non è un'indicazione legale. Provato su 14 località.
7. **Cosa fa l'app con la mia posizione?** La usa solo con l'app aperta; non la salviamo; per il percorso partono solo partenza e arrivo verso ORS (vedi `08_GPS`).
8. **Perché la mappa è OpenStreetMap?** Dati liberi (ODbL, attribuzione); non usiamo i server pubblici di openstreetmap.org per le tessere (D07); usiamo OpenFreeMap, senza garanzie di continuità.
9. **Come funziona il percorso a piedi?** ORS, profilo escursionistico; se passa sulla statale l'app lo dice (metri e tratto più lungo) e propone un'alternativa (D36). I dati OSM sui marciapiedi sono troppo incompleti (91% non indicato) per decidere dove c'è il marciapiede.
10. **Cosa non funziona o non è provato?** Android, email di avviso (PS-002), EXIF delle foto, bordo del confine, test automatici. Vedi `12_TEST`.
11b. **Possono usare l'app anche i minorenni?** Chi ha almeno 14 anni dichiarati sì (casella alla registrazione, non verificata né salvata, D40): gli utenti non possono contattarsi tra loro; i rischi che restano (foto con persone riconoscibili, testi liberi, nome utente pubblico) sono limitati da segnalazioni, blocchi e valutazione degli admin. Da verificare con il docente l'aspetto privacy.
11. **Perché avete tolto i mezzi pubblici?** L'app si usa a piedi o in auto, con la tenda: i mezzi pubblici non fanno parte dell'uso previsto, quindi la funzione è stata scartata.
12. **Come lavorate in due?** Rami `dev-studente-A` e `dev-studente-B`, merge verso `main` concordati (vedi `11_GIT`).
13. **Cosa fareste con più tempo?** Spostare la chiave ORS su un server, moderazione e controllo anti-account falsi, rilievo dei marciapiedi su OSM, test automatici, Android.

## 6. Da completare prima dell'esposizione
- Aggiornare D08 (provider tessere) con la scelta reale.
- Chiarire il limite dei 18 anni di OpenFreeMap (D08).
- Rileggere le risposte con il progetto aggiornato e togliere ciò che non è più vero.
