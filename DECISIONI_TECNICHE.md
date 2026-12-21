# Decisioni tecniche

Ultima revisione: 2026-10-26 (Expo al posto di Flutter su indicazione dello Studente A: nuova D28, D03 riaperta, D24 superata; nessuna conferma di B né del docente). Revisione precedente: 2026-10-05 (FASE 2, preparazione del pitch: lo Studente A ha indicato **Flutter** al posto della PWA, con **app vera per iPhone e Android** e **web app** nel browser per i PC; Android si prova con l'emulatore di Android Studio, consigliato dal docente. Modificate D01, D02, D03, D04, D05, D06, D12, D15, D20, D21; nuove D24, D25, D26). Revisione precedente: 2026-10-02 (D23 APPROVATA, Node.js 24 LTS con nvm). Revisione ancora precedente: 2026-09-28 (FASE 2 - Tecnologie, avvio: D04 riaperta; D05, D06, D09, D10 resi neutrali rispetto ai candidati; nuove D22, D23). Analisi completa delle alternative: `docs/15_TECNOLOGIE.md`. I requisiti (COSA fa il sistema) sono in `docs/01_PROGETTO.md`; questo file contiene solo le decisioni su COME realizzarlo.

Revisione 2026-10-12: **solo correzioni documentali, nessuna decisione è stata cambiata**. Aggiunti: la riga D27 nella tabella, le precisazioni su chi ha approvato, lo stato dei rami Git e la sezione "Differenze rispetto alla versione pubblicata".

## Regole di questo file

- Stati ammessi: **APPROVATA**, **DA DECIDERE**, **BLOCCATA**.
  - APPROVATA: decisione presa, non dipende da informazioni che ancora mancano.
  - DA DECIDERE: c'è una proposta, ma manca un'informazione, un test pratico o una conferma.
  - BLOCCATA: con le informazioni attuali non si può adottare (motivo scritto nella scheda).
- In ogni scheda si distingue tra:
  - **Fatto**: verificato su documentazione ufficiale (fonte in fondo al file) o dichiarato da uno studente;
  - **Proposto**: suggerimento non ancora approvato;
  - **Da verificare**: informazione che non conosciamo o che va provata in pratica.
- Fonti consultate il 2026-09-28. Prezzi, limiti e versioni cambiano: vanno ricontrollati prima dell'uso.
- **Chi ha approvato** (stato al 12/10/2026): salvo indicazione diversa, APPROVATA significa approvata dallo Studente A. Nei documenti non risulta una conferma scritta dello Studente B né del docente per nessuna decisione; per D23–D27 in particolare non c'è alcuna conferma esplicita. Una decisione "condivisa" lo diventa solo quando B la conferma per iscritto (e, dove serve, il docente risponde).
- Le versioni con le vecchie schede DT-001...DT-013 sono nella storia Git (commit `635f8c4`, `b4a9dc3`). La prima revisione D01-D19 non era stata salvata in un commit: questa la sostituisce (le differenze sono riassunte in `DIARIO_SVILUPPO.md`).

---

## Tabella riassuntiva

| ID | Decisione | Scelta proposta | Motivazione | Alternative | Stato |
| -- | --------- | --------------- | ----------- | ----------- | ----- |
| D01 | Piattaforme | App per iPhone e Android; web app nel browser per i PC (Windows, Linux, macOS) | Indicazione dello Studente A (2026-10-05) | Tutte e 5 come app installate; PWA per tutto | DA DECIDERE (indicata da A; B chiede conferma comune e risposta del docente) |
| D02 | Tipo di app | PWA come soluzione unica | Superata il 2026-10-05: app vera per i telefoni + web app per i PC, entrambe con Flutter (D24) | Flutter (D24) | BLOCCATA |
| D03 | React Native + Expo + MapLibre React Native | Expo in uso in via provvisoria (D28); MapLibre React Native non usato | Build iOS ancora bloccata sul Mac Intel di A (Xcode 26.4+); si lavora con Expo Go | Flutter (D24, superata) | RIAPERTA (vedi D28) |
| D04 | Linguaggio | Dart (segue D24); TypeScript/JavaScript non servono più | Flutter usa solo Dart | TypeScript, JavaScript | DA DECIDERE (segue D24) |
| D05 | Frontend: framework | Flutter (D24), sia per le app sia per la web app | Un solo codice | React + Vite | DA DECIDERE (segue D24) |
| D06 | Libreria della mappa | Proposta: `flutter_map` (funziona su telefoni e web) | `15_TECNOLOGIE.md` §15 | MapLibre GL JS, Leaflet, OpenLayers | DA DECIDERE |
| D07 | Tile pubblici openstreetmap.org come fonte principale | Non usarli | Best-effort, bloccabili senza preavviso | — | APPROVATA |
| D08 | Provider dei tile | Candidati: OpenFreeMap, VersaTiles, MapTiler | Scelta dopo un test pratico | Protomaps (self-hosting) | DA DECIDERE |
| D09 | Backend e autenticazione | Candidati: Supabase, Firebase, backend scritto da noi | Confronto in `15_TECNOLOGIE.md` §4.1 | PocketBase, Appwrite (non analizzati) | DA DECIDERE |
| D10 | Database | Candidati: relazionale (PostgreSQL), a documenti (Firestore) | Segue D09; `15_TECNOLOGIE.md` §4.2 | SQLite | DA DECIDERE |
| D11 | Coordinate | Proposto: `latitude` + `longitude` numerici nell'MVP; PostGIS aggiungibile dopo | Per la scala del progetto basta; meno concetti; nessuna funzione `rpc()` obbligatoria | PostGIS `geography(Point)` subito | DA DECIDERE |
| D12 | Hosting HTTPS | Candidati: Cloudflare Pages, Netlify (per la web app dei PC) | La web app va pubblicata in HTTPS (serve anche al GPS nel browser); GitHub Pages non disponibile per repository privati con account gratuito | Vercel Hobby, GitHub Pages | DA DECIDERE |
| D13 | Stato "acqua potabile" | 3 valori con predefinito "non verificato" + avviso; campo "fonte" in P2 | Prudenza; analisi in `01_PROGETTO.md` §5.3 | Sì/no; valori basati sul cartello | DA DECIDERE |
| D14 | Git e rami | `main`, `dev-studente-A`, `dev-studente-B` | `main` stabile | — | APPROVATA |
| D15 | Ruoli e dispositivi | A = Max (MacBook Air Intel, iPhone): interfaccia, mappa, GPS, build iPhone; B = Mayo (Windows 11, iPhone 15 Pro Max): database, login, grafica, test Android con emulatore (proposta del pitch) | Dati riferiti da entrambi | — | DA DECIDERE |
| D16 | Numerazione documenti | 14 documenti originali | Richiesta dello Studente A | 12 documenti | APPROVATA |
| D17 | Numerazione fasi | Fasi 0-19 originali (Fase 1 = Requisiti) | Lo Studente A ha avviato ufficialmente la Fase 1 = Requisiti | Vecchio elenco | APPROVATA |
| D18 | Segreti | Mai nel repository; `.env` ignorato da Git | Sicurezza | — | APPROVATA |
| D19 | Domande al docente | Vedi scheda | Da esse dipendono D02, D09, D12 | — | DA DECIDERE |
| D20 | Architettura complessiva | App Flutter (iPhone, Android, web) + Supabase (proposta) | Sintesi di D24, D09, D06, D12, D21 | Architettura PWA (superata) | DA DECIDERE |
| D22 | Storage delle immagini (dopo l'MVP) | Candidati: Supabase Storage, Firebase Storage (richiede piano Blaze con carta), storage proprio | `15_TECNOLOGIE.md` §4.4 | — | DA DECIDERE |
| D23 | Ambiente di sviluppo locale | Node.js 24 LTS (24.21.0, npm 11.19.0) su entrambi i computer; su A gestito con nvm, non con Homebrew; Docker non installato | Stessa versione principale per A e B; 24 è Active LTS | Node 26 (Current); Node con Homebrew; Docker per backend locale | APPROVATA da A (conferma esplicita di B non registrata; già applicata; da rivedere se D24 viene approvata: con Flutter Node non serve per l'app) |
| D21 | Offline | Mappa offline della Valle d'Aosta nelle app per telefono, dopo l'MVP, da una fonte che lo permetta | Richiesta dello Studente A (2026-10-05) | Nessun offline | DA DECIDERE |
| D24 | Tecnologia dell'app | Flutter (linguaggio Dart): un solo codice per app iPhone, app Android e web app per PC | Scelta dello Studente A per il pitch (2026-10-05); `15_TECNOLOGIE.md` §15 | Tauri 2; PWA (D02) | SUPERATA il 2026-10-23 (vedi D28) |
| D25 | Test su Android | Emulatore di Android Studio (consiglio del docente) | Nessun telefono Android disponibile | Telefono prestato | DA DECIDERE (prova pratica) |
| D26 | Ordine dell'MVP | Mappa e GPS → punti letti dal database → registrazione e login → aggiunta punto | Indicazione dello Studente A (2026-10-05) | Registrazione per prima | APPROVATA dallo Studente A soltanto (conferma di B non registrata) |
| D27 | Prototipo: gruppi di punti e icone | Clustering MapLibre (raggio 55 px, fino a zoom 13) e icone disegnate per tipo | Idea da HydrantMap, proposta di A (2026-10-07) | Pin uguali; marker HTML | PROPOSTA di A (da confermare con B) |
| D28 | Tecnologia dell'app | React Native + Expo (TypeScript, Expo Router) | Indicazione di A (2026-10-23); D03, D24 | Flutter (D24), PWA (D02) | APPROVATA da A (26/10/2026); conferma di B non registrata e non richiesta |
| D29 | Distribuzione e dati pubblici | Web app + file Android da GitHub; iPhone usa la web app; email/foto/account pubblici | Indicazione di A (2026-10-26); D28 | Apple Developer a pagamento; email non pubbliche | APPROVATA da A (26/10/2026); da verificare (web, Android, Xcode, privacy) |
---

## Differenze rispetto alla versione pubblicata (commit `bb9b849`) e approvazioni

Stato al 12/10/2026. "Pubblicata" = contenuto del commit `bb9b849` (30/09), presente su `origin/dev-studente-A` e `origin/dev-studente-B`. Le modifiche locali non sono ancora state salvate con un commit. Nessuna riga è cambiata di stato in questa revisione: la tabella documenta soltanto le differenze.

| ID | Versione pubblicata (`bb9b849`) | Versione locale (12/10) | Chi ha approvato / accordo |
| -- | ------------------------------- | ----------------------- | -------------------------- |
| D01 | APPROVATA, 5 piattaforme | DA DECIDERE, app iPhone/Android + web app per PC | La versione pubblicata era approvata da A. Il 05/10 B ha chiesto una conferma comune e la risposta del docente: nessuna conferma di B o del docente |
| D02 | DA DECIDERE, "proposta principale" | BLOCCATA come soluzione unica | Cambiamento deciso da A il 05/10; B non lo ha confermato |
| D04 | Tabella: DA DECIDERE (riaperta il 28/09); il diario del 28/09 la elenca tra le APPROVATE | DA DECIDERE (segue D24) | Incoerenza storica nel diario; lo stato valido è DA DECIDERE |
| D23 | DA DECIDERE, senza versione | APPROVATA (Node 24.21.0, npm 11.19.0, nvm su A) | Approvata da A (verificata sul suo Mac il 30/09); conferma esplicita di B non registrata |
| D24 | Non presente | DA DECIDERE (Flutter) | Proposta di A; B non conferma (05/10); nessuna risposta del docente |
| D25 | Non presente | DA DECIDERE (emulatore Android) | Proposta di A, su consiglio del docente; prova pratica da fare |
| D26 | Non presente | APPROVATA | Solo A; B non ha confermato |
| D27 | Non presente | PROPOSTA | Proposta di A (07/10); da confermare con B |

PWA e Flutter **non sono scelte definitive condivise**: D02 è bloccata come soluzione unica, D24 è solo una proposta di A.

---

## Tre cose da non confondere

| | Sito web responsive | PWA installabile | App nativa |
| - | ------------------- | ---------------- | ---------- |
| Cos'è | Un sito che si adatta a schermi grandi e piccoli | Un sito responsive con in più un manifest (e di solito un service worker) che il sistema può "installare" con un'icona | Un programma compilato per iOS o Android |
| Come si apre | Dal browser, digitando l'indirizzo | Dall'icona, in una finestra senza barra del browser | Dall'icona |
| Come si ottiene | Visitando l'indirizzo | Dal browser: "Installa" (Chrome/Edge) o Condividi → "Aggiungi alla schermata Home" (iPhone) | Store o installazione di sviluppo |
| Strumenti per crearla | Editor + browser | Editor + browser + HTTPS | Xcode (iOS), Android Studio (Android) |
| Nel nostro progetto | È la base | È l'obiettivo proposto (D02) | Bloccata (D03) |

**Manifest**: file JSON con nome, icone, colore e modalità di apertura dell'app. **Service worker**: script che il browser esegue "dietro" la pagina; può salvare file in una cache e servirli anche senza rete.

---

## Analisi: la PWA è adatta alle funzionalità del progetto?

Legenda: **S** = supportato; **SL** = supportato con limitazioni; **DV** = da verificare praticamente; **NA** = non adatto.

| # | Funzionalità | Esito | Spiegazione | Fonte / nota |
| - | ------------ | ----- | ----------- | ------------ |
| 1 | Mappa interattiva MapLibre GL JS | S + DV | Libreria TypeScript che disegna mappe nel browser con WebGL; uso con Vite documentato. Prestazioni sull'iPhone di A e sul telefono di B da provare | MapLibre GL JS docs |
| 2 | GPS / geolocalizzazione | SL | Solo in HTTPS e dopo il permesso dell'utente. Pensata per l'uso con l'app aperta; il funzionamento in background non è verificato e non è richiesto | MDN Geolocation API |
| 3 | Posizione dell'utente sulla mappa | S | `GeolocateControl` di MapLibre: pulsante "trova la mia posizione", opzionalmente segue lo spostamento; disabilitato se il permesso è negato | MapLibre GeolocateControl |
| 4 | Visualizzazione dei punti d'acqua | S | Dati letti da Supabase e mostrati come livello sulla mappa | MapLibre, Supabase |
| 5 | Ricerca dei punti vicini | S | Non dipende dalla PWA: calcolo nel database o nel browser (vedi D11) | PostGIS / D11 |
| 6 | Registrazione | S + DV | Supabase Auth (email e password, password salvate con bcrypt). Limiti di invio delle email di conferma: da verificare | Supabase Auth |
| 7 | Login / logout | SL | Funziona nel browser. Su iPhone la PWA installata è separata da Safari: probabilmente bisogna rifare il login dentro l'app installata (DV) | WebKit blog 16.4 |
| 8 | Profilo utente | S | Tabella profilo collegata all'utente, protetta da RLS | Supabase RLS |
| 9 | Aggiunta di nuovi punti | S | Modulo + scrittura nel database, consentita solo agli utenti registrati tramite RLS | Supabase RLS |
| 10 | Modifica dei propri punti (se prevista) | S | Regola RLS "solo l'autore può modificare". Se prevederla: da decidere nella fase Requisiti | Supabase RLS |
| 11 | Caricamento fotografie | S + DV | Supabase Storage; limite 50 MB per file e 1 GB totali nel piano Free: le foto dovranno essere ridotte prima dell'invio | Supabase Storage |
| 12 | Fotocamera dello smartphone | SL + DV | `<input type="file" accept="image/*" capture="environment">` apre la fotocamera sui telefoni; attributo non "Baseline" (non uguale in tutti i browser); sul computer apre la scelta file. Da provare su iPhone e Android | MDN `capture` |
| 13 | Segnalazione di problemi | S | Tabella segnalazioni + RLS | — |
| 14 | Verifica dello stato di una fontana | S | Tabella verifiche con data e autore | — |
| 15 | Filtri | S | Filtri sulla query o sul livello della mappa | — |
| 16 | Ricerca | S | Ricerca per nome nel database. La ricerca di indirizzi richiederebbe un servizio di geocodifica esterno: non prevista, non analizzata | — |
| 17 | Responsive design | S | CSS; è la base di qualsiasi sito moderno | — |
| 18 | Installazione come PWA su iPhone | SL + DV | Solo manuale: Condividi → "Aggiungi alla schermata Home" (da iOS 16.4 anche da browser diversi da Safari). Nessun pulsante "Installa" automatico: WebKit ha rifiutato l'evento `beforeinstallprompt`. Icona dal manifest o da `apple-touch-icon` | WebKit blog; WebKit bug 255716 |
| 19 | Installazione come PWA su Android | S + DV | Chrome propone l'installazione se: HTTPS, manifest con `name`/`short_name`, icone 192 e 512 px, `start_url`, `display` adatto, e dopo un minimo di interazione dell'utente. Firefox Android crea solo un collegamento | web.dev install criteria; MDN |
| 20 | HTTPS | S (obbligatorio) | Richiesto per GPS e installazione. Fornito dai servizi di hosting (D12). In sviluppo `localhost` è considerato sicuro, ma aprire l'app dal telefono con l'indirizzo di rete del computer (`http://192.168...`) NON è HTTPS: il GPS non funzionerà. Serve una soluzione per i test su telefono (DV) | MDN |
| 21 | Offline / cache | SL | Il service worker può salvare i file dell'app. Tile e dati offline non previsti: la policy OSM vieta il download in blocco e i ToS di OpenFreeMap vietano la raccolta automatica di dati senza permesso. Safari può cancellare i dati dei siti dopo 7 giorni senza uso; le PWA installate hanno un proprio contatore | OSMF; OpenFreeMap ToS; WebKit |
| 22 | Privacy e permessi GPS | S | Il browser chiede il permesso; se negato, l'app funziona lo stesso (mappa senza posizione). Proposta: la posizione non viene salvata; se il calcolo dei punti vicini avviene nel browser non lascia nemmeno il telefono | MDN; D11 |

**Esito dell'analisi**: nessuna funzionalità risulta "non adatta". Le limitazioni riguardano soprattutto iPhone (installazione manuale, login separato, fotocamera da provare) e i test su telefono durante lo sviluppo (HTTPS). Queste vanno provate in pratica prima di approvare D02.

### Differenze principali tra browser

| Aspetto | Safari / iPhone | Chrome / Android | Browser desktop |
| ------- | --------------- | ---------------- | --------------- |
| Installazione | Manuale da Condividi → "Aggiungi alla schermata Home"; nessun prompt automatico | Prompt automatico se i criteri sono soddisfatti; anche dal menu | Chrome/Edge: icona "Installa"; Safari 17+ su macOS: "Aggiungi al Dock"; Firefox: non installa |
| Dati e login | PWA installata separata da Safari | Condivisi col browser (DV) | Condivisi col browser |
| Cancellazione dati | Possibile dopo 7 giorni senza uso in Safari; PWA installata ha un contatore proprio | Nessuna regola simile trovata (DV) | — |
| Fotocamera con `capture` | DV | DV | Apre la scelta file |
| GPS | HTTPS + permesso | HTTPS + permesso | HTTPS + permesso; su computer senza GPS la posizione è approssimativa (DV) |

---

## Confronto delle alternative

A = React Native + Expo. B = React + Vite + PWA. C = B + Capacitor (la stessa web app "impacchettata" come app nativa). Nessun voto: per ogni criterio si dice cosa succede.

| Criterio | A. React Native + Expo | B. React + Vite + PWA | C. PWA + Capacitor |
| -------- | ---------------------- | --------------------- | ------------------ |
| Computer Studente A (Mac Intel) | SDK 56-57 richiedono Xcode 26.4+, non installabile su nessun MacBook Air Intel | Serve solo Node.js (Vite: 20.19+ o 22.12+) e un browser | Capacitor 8 richiede Xcode 26.0+ (macOS Sequoia 15.6): possibile solo se il Mac è il modello 2020 |
| Computer Studente B | Android: Android Studio; iOS impossibile senza Mac | Qualsiasi sistema con Node.js | Android: Android Studio; iOS impossibile senza Mac |
| iPhone | Build cloud + 99 USD/anno, oppure build locale bloccata | Browser Safari; installazione manuale | Come A per la parte iOS |
| Android | Sì, con development build | Sì, installazione PWA da Chrome | Sì, app nativa |
| Windows / Linux / macOS | No (MapLibre RN solo Android e iOS) | Sì, dal browser | Sì, come B |
| Difficoltà | Alta: toolchain native, development build | Media: web, React, TypeScript | B + toolchain native |
| Manutenzione | Aggiornamenti SDK e native | Un solo progetto web | Progetto web + progetti nativi |
| Costo | 0 per Android; 99 USD/anno per iPhone via cloud | 0 (piani gratuiti) | Come A |
| Mappe | MapLibre Native | MapLibre GL JS | MapLibre GL JS dentro l'app |
| GPS | Completo, anche in background | Solo app aperta, HTTPS | Completo con plugin |
| Fotocamera | Completa | Tramite `input` (DV) | Completa con plugin |
| Immagini | Supabase Storage | Supabase Storage | Supabase Storage |
| Autenticazione | Supabase Auth | Supabase Auth | Supabase Auth |
| Database | Supabase/PostgreSQL | Supabase/PostgreSQL | Supabase/PostgreSQL |
| Installazione | Store o build di sviluppo | Dal browser | Store o build di sviluppo |
| Pubblicazione | Store (account a pagamento su Apple) | Hosting HTTPS gratuito | Come A |
| Spiegazione all'esame | Media | Alta: un solo codice, concetti web standard | Media |
| Rischi principali | Blocco hardware; costo Apple | Limiti iOS; test HTTPS su telefono; docente | Complessità doppia |

**Conclusione proposta**: rispetto al criterio "realizzabile con i nostri dispositivi senza costi", B è l'unica opzione che funziona oggi per entrambi gli studenti. C non è necessaria ora: resta un'evoluzione possibile se in futuro servisse un'app da store (per Android è fattibile su qualsiasi sistema; per iOS dipende dal modello del Mac).

---

## Architettura proposta (NON implementata)

Proposta, subordinata all'approvazione di D02 e D09 (vedi D20).

```
Browser (iPhone, Android, Windows, macOS, Linux)
│
├── Frontend: React + Vite + TypeScript
│   ├── PWA: Web App Manifest + Service Worker (plugin compatibile con Vite, es. vite-plugin-pwa)
│   ├── Mappa: MapLibre GL JS  ──►  Provider tile (da decidere, D08)
│   └── GPS: Geolocation API del browser (via GeolocateControl)
│
└── HTTPS ──► Supabase
              ├── Auth (registrazione, login, sessione)
              ├── Database PostgreSQL (+ eventualmente PostGIS, D11)
              ├── Storage (fotografie)
              └── Row Level Security (regole di accesso sulle tabelle)

Sicurezza: chiave "publishable" nel frontend (pensata per essere pubblica, protetta da RLS);
chiave "secret" mai nel frontend né nel repository; valori in .env non versionato.
Hosting del frontend: servizio con HTTPS (D12).
```

---

## D01 - Piattaforme da supportare

- **Decisione**: app vera per **iPhone e Android**; **web app** usata dal browser per i PC (Windows, Linux, macOS).
- **Problema**: definire dove deve funzionare l'app e in che forma.
- **Alternative**: le 5 piattaforme come app installate (approvate il 2026-09-28); solo Windows, Linux, iOS come app (ipotesi intermedia del 2026-10-05, superata lo stesso giorno); PWA per tutto (D02).
- **Scelta**: app per i telefoni + web app per i PC.
- **Motivazione**: indicazione dello Studente A del 2026-10-05. Per Android, che nessuno dei due possiede, il docente ha consigliato l'emulatore di Android Studio (D25).
- **Conseguenze**: per i PC non servono programmi da installare né build separate (niente Visual Studio, niente computer Linux): basta un browser. La web app va pubblicata in HTTPS (D12). L'app iPhone si può compilare solo sul Mac di A (D24).
- **Stato**: DA DECIDERE. Indicata dallo Studente A il 2026-10-05; lo Studente B (05/10) è d'accordo solo se la confermiamo insieme e la chiediamo al docente (§19 n. 1 di `01_PROGETTO.md`).

---

## D02 - Tipo di applicazione: PWA

- **Decisione**: valutare una web app installabile (PWA) come direzione principale.
- **Problema**: un solo codice per 5 piattaforme, realizzabile da due principianti con i loro dispositivi.
- **Alternative**: A (React Native + Expo, bloccata), C (PWA + Capacitor, non necessaria ora). Vedi "Confronto delle alternative".
- **Fatti verificati**: vedi "Analisi: la PWA è adatta alle funzionalità del progetto?". Nessuna funzionalità "non adatta".
- **Cosa serve davvero per l'installabilità** (fatti):
  - HTTPS (o `localhost` in sviluppo) - MDN, web.dev;
  - manifest con `name` o `short_name`, `icons` 192 e 512 px, `start_url`, `display` (`standalone` o simili), senza `prefer_related_applications: true` - web.dev (criteri Chrome);
  - service worker: nella pagina attuale dei criteri Chrome non compare come requisito; serve comunque per la cache dei file dell'app - web.dev, vite-plugin-pwa;
  - iOS: nessun criterio tecnico obbligatorio, qualsiasi sito si può aggiungere alla Home; con manifest o `apple-touch-icon` si controllano icona e apertura senza barra del browser - WebKit.
- **Scelta**: proposta PWA fino al 2026-10-05. **Superata**: lo Studente A ha scelto app vere per i telefoni e una web app per i PC, entrambe con Flutter (D24). L'analisi sui limiti del browser (GPS solo in HTTPS, permessi) resta valida per la web app.
- **Svantaggi**: vedi limitazioni SL/DV; niente store; niente GPS in background.
- **Da verificare prima dell'approvazione**:
  1. prova pratica su iPhone dello Studente A e sul telefono dello Studente B (mappa, GPS, fotocamera, installazione);
  2. risposta del docente (D19);
  3. conferma dello Studente B.
- **Stato**: BLOCCATA dal 2026-10-05 come soluzione unica (era DA DECIDERE).

---

## D03 - React Native + Expo + MapLibre React Native

- **Decisione**: valutata come base dell'app.
- **Problema che l'ha bloccata** (fatti):
  - MapLibre React Native avvolge MapLibre Native per Android e iOS; non utilizzabile in Expo Go (serve development build).
  - Expo SDK 57 (attuale) e 56 richiedono Xcode 26.4+; Xcode 26.4.1+ richiede macOS Tahoe 26.2; nessun MacBook Air Intel supporta Tahoe. Il MacBook Air Intel più recente (2020) arriva a Sequoia (Xcode fino a 26.3).
  - Installare una build cloud (EAS) su iPhone richiede la distribuzione ad hoc, quindi l'Apple Developer Program a 99 USD/anno.
  - Non copre Windows e Linux con la stessa mappa (D01).
- **Alternative**: D02.
- **Scelta**: non adottare.
- **Stato**: RIAPERTA il 2026-10-23 (vedi D28): Expo è in uso con Expo Go, ma il blocco su iPhone e su MapLibre React Native non è risolto. Stato precedente: BLOCCATA. Si sbloccava solo se cambiavano D01 o i dispositivi disponibili. Nota 2026-10-05: con le nuove piattaforme (telefoni + web) resta bloccata per l'iPhone (Xcode richiesto non installabile sul Mac Intel di A); l'app si fa con Flutter (D24).

---

## D04 - TypeScript

- **Decisione**: codice in TypeScript (JavaScript con i "tipi": il computer segnala molti errori prima dell'esecuzione).
- **Alternative**: JavaScript.
- **Motivazione (proposta)**: MapLibre GL JS è scritta in TypeScript; template ufficiale Vite `react-ts`; vale per qualsiasi alternativa (A, B o C).
- **Svantaggi**: concetto in più.
- **Storia**: segnata APPROVATA in Fase 0; **riaperta il 2026-09-28 all'avvio della Fase 2** su indicazione dello Studente A, che ha chiesto di non considerare approvata nessuna tecnologia.
- **Aggiornamento 2026-10-05**: con Flutter (D24) il linguaggio è **Dart**; la scelta TypeScript/JavaScript non serve più.
- **Stato**: DA DECIDERE (segue D24).

---

## D05 - Frontend: framework e strumento di sviluppo (candidati React / nessun framework; Vite)

- **Decisione**: React (libreria per costruire l'interfaccia a "componenti") + Vite (strumento che avvia il progetto in sviluppo e lo prepara per la pubblicazione).
- **Fatti**: Vite 8 richiede Node.js 20.19+ o 22.12+; esiste il template `react-ts`. Node.js 22 e 24 sono versioni LTS. La guida React di Supabase usa Vite con le variabili `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`. MapLibre documenta la configurazione del worker con Vite.
- **Alternative**: HTML/JS senza librerie (disordinato con molte schermate); Vue/Svelte (non analizzati).
- **Da verificare**: Node.js installabile sui computer di A e B (versione di macOS di A ancora sconosciuta).
- **Aggiornamento 2026-10-05**: React + Vite non servono più; app e web app si costruiscono con Flutter (D24).
- **Stato**: DA DECIDERE (segue D24).

---

## D06 - Libreria della mappa (candidati MapLibre GL JS / Leaflet / OpenLayers)

- **Fatti**: libreria TypeScript, WebGL, browser; nessuna chiave richiesta dalla libreria; `GeolocateControl` per la posizione dell'utente (richiede HTTPS).
- **Alternative**: Leaflet (più semplice, soprattutto tile raster).
- **Da verificare**: prestazioni sui telefoni reali.
- **Aggiornamento 2026-10-05**: per Flutter la proposta è `flutter_map`, che funziona su tutte le piattaforme di Flutter (telefoni e web). La sua documentazione avverte che i tile pubblici di OpenStreetMap "NON sono liberi per tutti" e permette di usare tile di un altro server o salvati sul dispositivo. Da verificare: tile vettoriali e mappa offline.
- **Stato**: DA DECIDERE (dipende da D24 e da un test pratico).

---

## D07 - Non usare i tile pubblici di openstreetmap.org come fonte principale

- **Fatti** (OSMF Tile Usage Policy): best-effort, nessuna SLA, blocco possibile senza preavviso, User-Agent identificativo, cache minima 7 giorni, vietati download in blocco e funzioni offline.
- **Dati OSM**: licenza ODbL; attribuzione "© OpenStreetMap contributors" obbligatoria.
- **Stato**: APPROVATA.

---

## D08 - Provider dei tile

**Tile**: le "tessere" della mappa. **Stile**: le regole che decidono colori e simboli. **Attribuzione**: la scritta obbligatoria che cita chi fornisce dati e mappa.

| Criterio | OpenFreeMap | VersaTiles | MapTiler (piano Free) | Protomaps (self-hosting) |
| -------- | ----------- | ---------- | --------------------- | ------------------------ |
| Costo | Gratis (donazioni) | Gratis | Gratis entro i limiti | Gratis il software; serve uno spazio web |
| API key | No | No | Sì | No |
| Limiti | Nessuno dichiarato | Nessuno indicato nella pagina consultata (DV) | 5.000 sessioni mappa e 100.000 richieste/mese; oltre, servizio fermo fino al mese dopo | Dipende dall'hosting |
| Licenza/condizioni | Open source; ToS "as-is", servizio interrompibile senza preavviso; vietata la raccolta automatica di dati; **chi integra il servizio deve avere almeno 18 anni** | Software FLOSS (Unlicense); condizioni del server pubblico DV | Solo uso non commerciale/test; età minima 13 anni per l'account | BSD + ODbL |
| Attribuzione | "OpenFreeMap © OpenMapTiles Data from OpenStreetMap" (automatica con MapLibre) | DV | "© MapTiler" + "© OpenStreetMap" + logo MapTiler | © OpenStreetMap |
| Progetto scolastico | Consentito; attenzione al requisito dei 18 anni | DV | Uso non commerciale: da confermare che la scuola rientri (MapTiler non definisce il caso) | Sì |
| Affidabilità | Nessuna garanzia | Nessuna garanzia indicata | Servizio commerciale, ma si ferma al superamento dei limiti | Dipende da noi |
| Compatibilità MapLibre GL JS | Sì (stile `https://tiles.openfreemap.org/styles/liberty`) | Sì (stili pronti) | Sì | Sì (serve il protocollo PMTiles) |
| Adatto a una piccola PWA | Sì | Sì (DV) | Sì, ma chiave e limiti | Più complesso: piano B |

- **Proposta**: test pratico con OpenFreeMap e VersaTiles; MapTiler come riserva.
- **Da verificare**: chi può accettare i termini di OpenFreeMap (età minima 18 anni); condizioni del server pubblico VersaTiles.
- **Stato**: DA DECIDERE (scelta dopo test pratico, come richiesto).

---

## D09 - Backend e autenticazione (candidati Supabase / Firebase / backend proprio)

Fase 2: aggiunto Firebase tra i candidati. FATTO: Cloud Storage for Firebase richiede il piano Blaze (con carta di credito); i Termini contengono la frase "my use of any Firebase service is for purposes related to my trade, business, craft, or profession" (compatibilità con un progetto scolastico DV). Dettagli in `docs/15_TECNOLOGIE.md` §4.1. Sotto: dati su Supabase raccolti in Fase 0.

- **Fatti**:
  - Piano Free: 500 MB database, 1 GB storage file (massimo 50 MB per file), 50.000 utenti attivi/mese, 5 GB traffico, 2 progetti attivi, pausa dopo 1 settimana di inattività, nessun backup.
  - Auth: password salvate come hash bcrypt.
  - Guida ufficiale React + Vite.
  - **RLS (Row Level Security)**: regole nel database che decidono chi può leggere o modificare ogni riga. Una tabella esposta senza RLS è leggibile e scrivibile da chiunque abbia i permessi; con RLS attiva e senza regole non si legge nulla.
  - Chiave "publishable": può stare nel frontend (protetta da RLS). Chiave "secret": solo in backend, mai nel browser o nel repository.
  - Nei Termini di Supabase consultati non è indicata un'età minima.
- **Alternative**: backend scritto da noi (server da gestire).
- **Stato**: DA DECIDERE (docente, Studente B).

---

## D10 - Database (candidati relazionale PostgreSQL / a documenti Firestore)

- **Fatto**: ogni progetto Supabase include PostgreSQL.
- **Stato**: DA DECIDERE (segue D09).

---

## D11 - Coordinate: latitude/longitude oppure PostGIS

### Spiegazione semplice
- **A. Due numeri** (`latitude`, `longitude`): il punto è salvato come due colonne numeriche. Per "fontane entro 500 m" si fa in due passi: (1) il database restituisce i punti dentro un "rettangolo" attorno all'utente (confronto tra numeri, facile da capire); (2) si calcola la distanza esatta con una formula (es. Haversine) e si scartano quelli oltre 500 m.
- **B. PostGIS `geography(Point)`**: il punto è salvato come oggetto geografico. Per "entro 500 m" basta `ST_DWithin(posizione, mio_punto, 500)`: distanza in metri, calcolata sulla Terra, con indice spaziale.

### Fatti
- `ST_DWithin` su `geography` usa metri e sfrutta gli indici (documentazione PostGIS).
- Su Supabase PostGIS va installato nello schema `extensions`; dal client JavaScript i dati geografici arrivano in formato binario (WKB), quindi servono funzioni SQL chiamate con `rpc()` per leggerli comodamente.

### Confronto

| Aspetto | A. latitude + longitude | B. PostGIS |
| ------- | ----------------------- | ---------- |
| Salvare un punto | Due numeri | Serve costruire un punto geografico |
| Leggere i punti dal client | Diretto | Tramite vista o funzione `rpc()` |
| "Entro X metri" | Rettangolo + formula (più righe di codice) | Una funzione (`ST_DWithin`) |
| Precisione | Sufficiente a distanze di pochi km | Esatta |
| Velocità con pochi punti (Valle d'Aosta) | Sufficiente (da verificare con dati reali) | Ottima |
| Concetti nuovi | Pochi | Estensioni, tipi geografici, SRID, funzioni SQL |
| Spiegazione all'esame | Facile | Interessante se capita davvero |

### Proposta
A nell'MVP. Motivi concreti: il numero di punti previsto è piccolo; la mappa usa comunque longitudine e latitudine; niente `rpc()` obbligatorie per ogni lettura. Se in seguito servisse, si può aggiungere una colonna PostGIS calcolata dalle due colonne esistenti senza perdere dati (DV nella fase Database). PostGIS non viene scartato: viene rimandato finché non serve.

- **Stato**: DA DECIDERE (nella fase Database, con esempi reali).

---

## D12 - Hosting HTTPS

| Servizio | Fatti (piano gratuito) | Nota |
| -------- | ---------------------- | ---- |
| GitHub Pages | Con GitHub Free solo per repository **pubblici**; la visibilità del nostro repository è contraddittoria nei documenti (diario 28/09: privato; Max, 12/10: pubblico): da confermare. Sito max 1 GB, 100 GB/mese | Richiederebbe repository pubblico o GitHub Pro (DV se disponibile gratis per studenti) |
| Cloudflare Pages | 500 build/mese, 20.000 file, file max 25 MiB | Nessun limite di traffico indicato nella pagina limiti (DV) |
| Netlify | 300 crediti/mese; al superamento i siti vanno in pausa fino al mese successivo; HTTPS incluso | — |
| Vercel Hobby | Solo uso personale non commerciale; nessuna funzione di collaborazione in team | Poco adatto a due studenti |

- **Problema aggiuntivo**: provare l'app sul telefono durante lo sviluppo richiede HTTPS (vedi analisi, punto 20).
- **Da verificare**: età minima e condizioni per l'account; come fare test HTTPS dal telefono.
- **Aggiornamento 2026-10-05**: serve per pubblicare la **web app per i PC** (Flutter web). Le app per telefono non usano l'hosting.
- **Stato**: DA DECIDERE.

---

## D13 - Stato "acqua potabile"

- **Proposta** (Fase 1): opzione A nell'MVP (`potabile` / `non_potabile` / `non_verificato`, predefinito `non_verificato`, etichette prudenti "Indicata come..." e avviso fisso), evoluzione verso l'opzione C in P2 (campo facoltativo "fonte dell'informazione"). Alternative e motivazioni: `docs/01_PROGETTO.md` §5.3 (requisito RQ-01).
- **Stato**: DA DECIDERE (conferma degli studenti).

---

## D14 - Git e rami

- **Scelta**: `main` (stabile), `dev-studente-A`, `dev-studente-B`; non si lavora direttamente su `main`.
- **Fatti** (verificati sul Mac dello Studente A): `main` allineato a `origin/main` (`635f8c4`); `dev-studente-A` (`b4a9dc3`) e `dev-studente-B` solo in locale. **Aggiornamento 2026-10-12**: `origin/dev-studente-A` e `origin/dev-studente-B` puntano entrambi a `bb9b849` (verificato il 12/10/2026 su indicazione di Max; la sessione di Claude non ha potuto interrogare GitHub); `origin/main` è a `635f8c4` (copia locale). Il ramo locale `dev-studente-B` di Max è ancora a `635f8c4`: è una copia locale indietro, non una differenza su GitHub.
- **Stato**: APPROVATA.

---

## D15 - Ruoli e dispositivi

- **Studente A**: Max. MacBook Air Intel (modello e macOS DV), iPhone (versione iOS DV).
- **Studente B**: Mayo. GitHub `invinco` (già collaboratore del repository). Windows 11 Pro (build 26200, 64 bit), 15,5 GB RAM, 49 GB liberi; Git 2.54.0, Node.js v24.21.0, npm 11.19.0; telefono iPhone 15 Pro Max. Dati riferiti dallo Studente B il 2026-09-30 tramite resoconto scritto (non verificati da questa chat).
- **Conseguenza**: entrambi i telefoni sono iPhone. TEST ANDROID: con l'emulatore di Android Studio (D25), meglio sul PC di B. TEST LINUX: basta un browser su Linux (web app); dispositivo ancora DV.
- **Divisione proposta nel pitch (2026-10-05)**: A interfaccia, mappa e GPS (e build iPhone, possibile solo su Mac); B database, login e grafica (e test Android con emulatore).
- **Stato**: DA DECIDERE (resta da confermare con B chi fa cosa).

---

## D16 - Numerazione della documentazione

`docs/01_PROGETTO` ... `docs/14_PREPARAZIONE_ESAME` come nelle istruzioni originali. **Stato**: APPROVATA.

---

## D17 - Numerazione delle fasi

- **Scelta**: fasi 0-19 delle istruzioni originali (0 Analisi, 1 Requisiti, 2 Tecnologie, 3 Architettura, 4 Git/GitHub, ...). Le attività Git già svolte appartengono alla Fase 4, anticipata.
- **Motivazione**: il 2026-09-28 lo Studente A ha dichiarato completata la Fase 0 e avviato ufficialmente la "FASE 1 - REQUISITI".
- **Stato**: APPROVATA (da comunicare allo Studente B).

---

## D18 - Segreti e chiavi

- Password, token e chiave "secret" mai nel repository; file `.env` escluso da `.gitignore` (presente); `.env.example` senza valori reali.
- La chiave "publishable" di Supabase è pensata per essere visibile nel browser (fatto, Supabase API keys); la teniamo comunque in `.env` per avere tutta la configurazione in un solo posto.
- Se Supabase viene approvato: RLS attiva su ogni tabella (fatto: raccomandazione ufficiale).
- **Stato**: APPROVATA (regola sui segreti). La parte RLS segue D09.

---

## D19 - Domande al docente

Elenco aggiornato in Fase 1: `docs/01_PROGETTO.md` §19 (8 domande: PWA, Supabase, pubblicazione online, repository pubblico, regole della scuola su account/email/foto/privacy, scadenza, amministratore e moderazione delle foto, età minima per creare account sui servizi esterni).

**Risposte riferite dallo Studente A il 2026-10-26** (nessuna conferma scritta del docente nel repository): 1 sì (app Expo con Expo Go accettabile); 2 sì (Supabase); 3 serve la pubblicazione online; 4 repository pubblico; 5 riferito da A: foto, account e soprattutto email pubblici per contattare chi carica informazioni false (da verificare con il docente, rischio privacy, vedi D29); 6 sì (scadenza aprile 2027); 7 scelta degli studenti, la gestirebbe A; 8 nessuna età minima. Dettaglio in `docs/01_PROGETTO.md` §19.

**Stato**: PARZIALE: risposte riferite da A, nessuna conferma scritta del docente; sulla 5 (privacy) resta da verificare se le email pubbliche siano accettabili. Da D19 dipendono D02, D09, D12.

---

## D20 - Architettura complessiva

- **Proposta**: fino al 2026-10-05 vedi "Architettura proposta" (PWA, superata). Nuova proposta: un solo progetto **Flutter** che produce app iPhone, app Android e web app per i PC; mappa `flutter_map`; backend **Supabase** (esiste un pacchetto per Flutter, DV); web app pubblicata in HTTPS (D12); mappa offline nelle app dopo l'MVP (D21). Niente è stato implementato.
- **Stato**: DA DECIDERE (dipende da D24, D06, D08, D09, D11, D12, D21).

---

## D22 - Storage delle immagini

- **Problema**: dopo l'MVP servono foto pubbliche, ridotte e senza metadati (`01_PROGETTO.md` §8).
- **Alternative**: Supabase Storage (FATTO: Free 1 GB, max 50 MB per file); Firebase Storage (FATTO: solo con piano Blaze, carta di credito); storage proprio (serve un server).
- **Stato**: DA DECIDERE (non serve per l'MVP).

---

## D23 - Ambiente di sviluppo locale

- **Problema**: quali programmi devono installare i due studenti, con quali versioni, in modo che i due ambienti siano uguali.
- **Fatti**: Node.js ha binari per macOS da 13.5 e Windows da 10; Vite richiede Node 20.19+ o 22.12+; Node 24 è **Active LTS**, Node 22 Maintenance LTS, Node 26 "Current" (nodejs.org, verificato 2026-09-30); Docker serve solo per eseguire Supabase in locale.
- **Alternative considerate**: tenere Node 26 su A (diverso da B, non LTS); installare Node 24 con Homebrew (escluso dallo Studente A); pacchetto ufficiale da nodejs.org (sovrascrive il collegamento di Homebrew in `/usr/local/bin`, una sola versione); **nvm** (version manager, più versioni, nessun Homebrew).
- **Scelta**:
  - **Node.js 24 LTS** su entrambi i computer. Versione attuale: **24.21.0**, npm **11.19.0**.
  - Studente A (Mac Intel x86_64, macOS 14.8.5): Node installato e gestito con **nvm 0.40.3** (script ufficiale, cartella `~/.nvm`, righe di caricamento in `~/.zshrc`); `default -> 24`.
  - **Homebrew non deve essere usato per gestire Node** nel progetto.
  - Docker non installato: non serve finché il backend è online (D09).
- **Motivazione**: stessa versione principale per A e B evita differenze tra gli ambienti; LTS è la versione consigliata per i progetti; nvm permette di cambiare versione in futuro senza Homebrew.
- **Verificato sul Mac di A (2026-09-30, output del Terminale)**: `node -v` = v24.21.0, `npm -v` = 11.19.0, `which node` = `~/.nvm/versions/node/v24.21.0/bin/node`, `nvm current` = v24.21.0, `nvm alias default` = `default -> 24 (-> v24.21.0)` in un Terminale nuovo.
- **Riferito dallo Studente A (non verificato da Claude)**: Node 26 di Homebrew rimosso (2026-10-02).
- **Studente B**: Node v24.21.0, npm 11.19.0 (riferito 2026-09-30); metodo di installazione su Windows non noto.
- **Conseguenze**: ogni nuovo Terminale di A carica nvm; chi aggiunge un computer al progetto deve installare Node 24. Se in futuro D09 richiedesse un backend in locale, la parte su Docker va rivalutata. Da valutare più avanti: un file `.nvmrc` nel repository con la versione concordata (modifica del progetto, non ancora fatta).
- **Nota 2026-10-05**: lo Studente B ha chiesto di sospendere la modifica di Node 26 sul Mac di A. La modifica era già stata fatta il 30/09-02/10 (Node 24 con nvm, Node 26 di Homebrew rimosso): non c'è nulla da sospendere. Con Flutter (D24) Node non serve per l'app; D23 resta com'è e verrà rivista quando D24 sarà decisa.
- **Stato**: APPROVATA da A. B ha riferito le stesse versioni (Node v24.21.0, npm 11.19.0) il 30/09, ma una conferma esplicita della decisione non è registrata (stato al 12/10/2026).

---

## D21 - Offline

- **Problema**: in montagna la rete può mancare.
- **Fatti**: policy OSM vieta prefetch dei tile; ToS OpenFreeMap vieta raccolta automatica senza permesso; il service worker può comunque salvare i file dell'app.
- **Proposta**: A (nessun offline) nell'MVP; B (cache minima dell'interfaccia) in P1 insieme all'installazione; C (offline con sincronizzazione) non prevista. Analisi: `docs/01_PROGETTO.md` §11.
- **Aggiornamento 2026-10-05**: lo Studente A vuole una **mappa offline** (in montagna spesso non c'è campo); è un punto di forza nel pitch. Proposta: dopo l'MVP, nelle **app per telefono**, una mappa della sola Valle d'Aosta salvata sul dispositivo, presa da una fonte che lo permette (es. estratto OSM in un file tipo PMTiles; DV). Vietato scaricarla dai server pubblici OSM (D07). Nella web app per PC l'offline non è previsto.
- **Stato**: DA DECIDERE.

---

## D24 - Tecnologia dell'app: Flutter

- **Decisione**: costruire con **Flutter** un'app vera per iPhone e Android e la web app per i PC.
- **Problema**: il 2026-10-05 lo Studente A ha chiesto un'app vera per i telefoni e una web app per i PC.
- **Spiegazione semplice**: Flutter è un kit di Google per creare app; si scrive il codice una volta nel linguaggio **Dart** e si ottengono l'app iPhone, l'app Android e un sito (web app).
- **Alternative**: Tauri 2 (interfaccia web + Rust: due linguaggi); PWA per tutto (D02, sul telefono non è un'app vera); React Native + Expo (D03, bloccata).
- **Fatti** (fonti in fondo, 2026-10-05):
  - Flutter supporta Android, iOS 15+, web (Chrome, Firefox, Edge: ultime 2 versioni; Safari 15.6+), oltre a Windows, Linux e macOS;
  - l'app iPhone si compila **solo su un Mac con Xcode**; l'app Android con Android Studio (su qualsiasi sistema); la web app con un browser Chrome;
  - **Flutter sta abbandonando i Mac Intel**: "Future Flutter releases will require Apple Silicon"; nessuna data indicata;
  - il Mac di A (Intel, macOS 14.8.5) può installare al massimo **Xcode 16.2** (Xcode 16.3 e successivi richiedono macOS 15);
  - con un account Apple gratuito l'app va solo sui propri dispositivi (max 3) e il profilo scade dopo **7 giorni**: va reinstallata; pubblicarla sull'App Store richiede l'Apple Developer Program (99 USD/anno, contro il vincolo €0).
- **Scelta**: Flutter (scelta dello Studente A per il pitch).
- **Conseguenze**: D04 diventa Dart; cambiano D05 e D06; l'app iPhone dipende dal Mac di A; la web app va pubblicata (D12); piano B per iPhone: usare la web app anche sul telefono.
- **Da verificare prima dell'approvazione**:
  1. installare Flutter sul Mac di A e verificare che `flutter doctor` accetti Xcode 16.2;
  2. installare un'app di prova su un iPhone (DV: Xcode 16.2 con iOS aggiornato);
  3. installare Flutter e Android Studio sul PC di B, creare un'app di prova e avviarla nell'emulatore Android (D25) e nel browser (web);
  4. conferma dello Studente B e del docente (domanda §19 n. 1 di `01_PROGETTO.md`).
- **Rete di sicurezza (punto sollevato dallo Studente B, 05/10)**: il piano B "web app su iPhone" copre solo il problema dell'installazione su iPhone, **non** il rischio di non imparare Dart e Flutter in tempo, perché anche la web app è fatta in Flutter. Proposta: prova a tempo fino a **fine novembre 2026**: se entro quella data non abbiamo in Flutter una mappa con alcuni punti di prova funzionante sul web e su almeno un telefono (o emulatore), si torna alla PWA (D02: React + Vite + MapLibre GL JS), già analizzata e utilizzabile anche sui telefoni dal browser. Da confermare da entrambi.
- **Stato**: SUPERATA il 2026-10-23 su indicazione dello Studente A (vedi D28). Prima era DA DECIDERE: lo Studente B (05/10) non aveva confermato. Testo conservato come storico.

---

## D25 - Test su Android con l'emulatore di Android Studio

- **Decisione**: provare l'app Android con l'emulatore di Android Studio, come consigliato dal docente.
- **Problema**: nessuno dei due ha un telefono Android.
- **Spiegazione semplice**: un emulatore è un programma che simula un telefono Android sul computer.
- **Fatti** (developer.android.com, 2026-10-05): per un'esperienza buona l'emulatore richiede **16 GB di RAM**, **16 GB di disco** e Windows 10+ o macOS 12+ a 64 bit; con meno risorse "potrebbe funzionare, ma non in modo fluido".
- **Conseguenza**: il Mac di A (8 GB RAM, circa 15 GB liberi) è sotto i requisiti; il PC di B (15,5 GB RAM, 49 GB liberi) è vicino ai requisiti. Proposta: emulatore sul PC di B.
- **Limiti**: nell'emulatore la posizione GPS si imposta a mano; non sostituisce del tutto un telefono reale.
- **Da verificare**: installazione e avvio dell'emulatore sul PC di B.
- **Stato**: DA DECIDERE (prova pratica).

---

## D26 - Ordine di sviluppo dell'MVP

- **Decisione**: 1) mappa con la posizione GPS; 2) punti d'acqua letti dal database; 3) registrazione e login; 4) aggiunta di un nuovo punto.
- **Problema**: in che ordine costruire l'MVP.
- **Alternative**: "registrazione → login → mappa → ..." (istruzioni del progetto); MVP in due tappe (RQ-04, `01_PROGETTO.md` §4.2), che aveva già questo spirito.
- **Motivazione**: indicazione dello Studente A del 2026-10-05; prima si vede la mappa funzionante, poi si affronta la parte degli account.
- **Conseguenze**: i primi punti di prova vengono inseriti dagli sviluppatori; RQ-04 si considera risolta in questo senso.
- **Stato**: APPROVATA dallo Studente A soltanto. Non risulta una conferma di B (stato al 12/10/2026): non è una decisione condivisa.

---

## D27 - Prototipo: gruppi di punti e icone per tipo

- **Decisione**: nella mappa del prototipo i punti vicini si raggruppano (clustering) e ogni punto ha un'icona disegnata in base al tipo.
- **Problema**: con molti punti, da lontano la mappa si riempie di pin uguali; non si capisce dove ci sono più fontane né di che tipo sono.
- **Alternative**: pin uguali per tutti (com'era); marker HTML (si staccano dal terreno in 3D); gruppi con testo dei font della mappa.
- **Scelta**: clustering di MapLibre (raggio 55 px, fino allo zoom 13), cerchi più grandi con più punti, numero disegnato come immagine; icone disegnate con canvas per tipo, potabilità indicata con colore + simbolo.
- **Motivazione**: idea presa da HydrantMap (hydrantmap.org), proposta dello Studente A del 2026-10-07; il numero come immagine evita che i gruppi spariscano se i font non si scaricano (offline).
- **Conseguenze**: più codice in `app.js` (disegni delle icone); nell'app vera (Flutter, D24) servirà l'equivalente (per flutter_map esistono plugin di clustering, da verificare).
- **Stato**: PROPOSTA dallo Studente A, da confermare con lo Studente B.

---

## D28 - Tecnologia dell'app: React Native + Expo

- **Decisione**: costruire l'app per iPhone e Android con **React Native + Expo** (TypeScript, Expo Router), al posto di Flutter (D24).
- **Problema**: il 2026-10-23 lo Studente A ha chiesto di abbandonare Flutter e iniziare subito a sviluppare con Expo.
- **Spiegazione semplice**: React Native è un kit per fare app per telefono con JavaScript/TypeScript; Expo è uno strumento che semplifica sviluppo e prova: con l'app Expo Go si vede l'app sul telefono senza compilarla.
- **Alternative**: Flutter (D24, superata); PWA (D02, bloccata come soluzione unica).
- **Fatti** (documentazione ufficiale, controllata il 2026-10-19/23):
  - Expo SDK 58 richiede React Native 0.88, Node.js 22.13+ e, per le build iOS locali, Xcode 26.4+, che il Mac Intel di A non può installare;
  - Expo Go non richiede Xcode e include `react-native-webview` e `expo-location`;
  - MapLibre React Native non funziona in Expo Go (serve una development build); su iPhone una build nel cloud (EAS) richiede l'Apple Developer Program, 99 USD/anno, contro il vincolo €0;
  - i tile pubblici di OpenStreetMap vietano il download offline e non danno garanzie di servizio.
- **Cosa è stato fatto**: `app-mobile/` creato con `create-expo-app` (SDK 58); mappa MapLibre GL JS in una WebView con stile OpenFreeMap (come nel prototipo web); GPS con `expo-location` solo su richiesta dell'utente; punti letti da Supabase (tabella `punti`, `database/01_punti.sql`, lettura pubblica e nessuna scrittura). Commit `dde27f3` e `4c44a91` su `dev-studente-A`.
- **Scelta**: Expo, per iniziare (scelta dello Studente A).
- **Conseguenze**: Dart non serve più; D04 (linguaggio) torna a TypeScript, ancora DA DECIDERE; D06 (mappa): al momento MapLibre GL JS in una WebView, provvisorio; su iPhone si lavora con Expo Go e non esiste una build installabile senza Apple Developer a pagamento; la web app per i PC non è stata decisa.
- **Non verificato**: Android (Mayo su Windows), mappa offline, limiti e pausa dei progetti Supabase gratuiti, pubblicazione sugli store.
- **Stato**: APPROVATA dallo Studente A il 2026-10-26 ("decido io, non serve la conferma di Mayo"). **Conferma dello Studente B non registrata e non richiesta da A.** Il docente, secondo quanto riferito da A, ha risposto di sì alla domanda 1 del §19 (app Expo con Expo Go accettabile).
  - Aggiornamento 2026-10-26: lo Studente A ha ribadito "useremo Expo e non Flutter". Nessuna conferma scritta di B o del docente è registrata: lo stato resta PROPOSTA finché non viene registrata.

---

## D29 - Distribuzione, pubblicazione e dati pubblici degli utenti

- **Decisione (proposta di A, 2026-10-26)**: pubblicare da GitHub (1) una web app, (2) un file installabile per Android; su iPhone gli utenti usano la web app. All'esame l'app verrebbe mostrata con Xcode. Foto, account e soprattutto email degli utenti sarebbero pubblici, per poter contattare chi carica informazioni false.
- **Problema**: il docente ha confermato (riferito da A) la pubblicazione online e il repository pubblico; senza Apple Developer a pagamento un'app vera per iPhone non è distribuibile (D28, V-01).
- **Fatti** (documentazione ufficiale, 2026-10-26):
  - web app: `npx expo export -p web` crea la cartella `dist`; per GitHub Pages si imposta `experiments.baseUrl` a `/nome-del-repository` in `app.json` e si usa `gh-pages --nojekyll -d dist` (guida "Publishing websites", docs.expo.dev);
  - EAS Build, piano Free: "un numero limitato di build a bassa priorità" al mese; la pagina dei piani non dà i numeri (docs.expo.dev/billing/plans);
  - su iPhone non si installa da GitHub: serve l'Apple Developer Program, 99 USD/anno (D28).
- **Da verificare (DV)**:
  1. **Web**: la mappa di `app-mobile` usa `react-native-webview`, che per quanto so non è pensato per il web: la mappa potrebbe richiedere un'altra soluzione nella versione web. Non è stato provato nessun `expo export -p web`.
  2. **Android**: numeri e condizioni del piano Free di EAS; alternativa da analizzare: build locale con Android Studio sul PC di B.
  3. **Xcode all'esame**: D28 riporta che Expo SDK 58 richiede Xcode 26.4+ per le build iOS locali e che il Mac Intel di A non può installarlo. Mostrare l'app con Xcode quindi potrebbe non essere possibile; alternative già disponibili: Expo Go sull'iPhone (provato il 23-26/10) e la web app.
  4. **Privacy**: email pubbliche di utenti reali (senza età minima, quindi anche minorenni) espongono a spam e molestie e richiedono una base giuridica e un'informativa. Alternative da valutare con il docente: nome utente pubblico + pulsante "contatta/segnala" che inoltra il messaggio senza mostrare l'email; email visibile solo agli amministratori.
- **Aggiornamento 2026-10-26 (14:52), scelta di A sulla privacy**: gli utenti hanno un **nome utente pubblico**; l'email **non** è mai mostrata. Chi vuole segnalare o contattare un utente usa un pulsante "contatta/segnala" e il messaggio viene inoltrato senza rivelare l'email. Conseguenze da progettare (Fasi 6-8 e 14): nome utente separato dall'email nella tabella dei profili; un modo per inoltrare i messaggi (serve un pezzo di backend e probabilmente un servizio di invio email: limiti e costi DV); regole di accesso (RLS) che impediscano di leggere le email degli altri.
- **Intenzione di A sull'esame**: ottenere Xcode con un hackintosh. Non analizzato né deciso: vedi nota sotto.
- **Nota hackintosh (DV)**: la licenza di macOS ammette l'uso solo su computer Apple; non è verificato che una versione di macOS adatta a Xcode 26.4+ funzioni sul tuo hardware. Non è un requisito per l'esame: Expo Go sull'iPhone e la web app sono alternative già disponibili.
- **Nota download (DV)**: un'app iPhone scaricabile da chiunque richiede in ogni caso l'Apple Developer Program (99 USD/anno), con o senza Xcode. Gratis resta: codice su GitHub (chi vuole se la compila), web app per tutti, file installabile per Android.
- **Stato**: APPROVATA da A il 2026-10-26 ("decido io"); conferma di B non registrata e non richiesta da A. A (14:56) considera sufficiente il pulsante "contatta/segnala" per la privacy degli utenti e non chiede altre verifiche al docente. Resta comunque vero che l'app conserva le email degli utenti: con utenti reali servono un'informativa privacy e regole di accesso (RLS) che le proteggano (era la domanda 5 del §19: la scelta sul contatto riduce il rischio privacy ma resta da verificare).

---

## Corrispondenza con le vecchie decisioni DT-xxx

| Vecchia | Nuova |
| ------- | ----- |
| DT-001 React Native + Expo + TS | D03, D04 |
| DT-002 MapLibre con development build | D03, D06 |
| DT-003 OpenFreeMap | D07, D08 |
| DT-004 Supabase | D09 |
| DT-005 PostGIS | D11 |
| DT-006 Numerazione 12 documenti | D16 (sostituita) |
| DT-007 Versioni Expo | D03, D05 |
| DT-008 PWA | D01, D02 |
| DT-009 Hosting | D12 |
| DT-010 React, Vite, versioni | D05 |
| DT-011 Stato potabile | D13 |
| DT-012 Docente | D19 |
| DT-013 Ruoli | D15 |

## Fonti consultate il 2026-10-05

- Flutter, piattaforme supportate: https://docs.flutter.dev/reference/supported-platforms
- Flutter, installazione (nota sui Mac Intel): https://docs.flutter.dev/install/manual
- Flutter, deprecazione di Intel su macOS: https://github.com/flutter/flutter/issues/188328
- flutter_map: https://docs.fleaflet.dev/
- Apple, requisiti di Xcode: https://developer.apple.com/xcode/system-requirements
- Apple, account gratuito e programma a pagamento: https://developer.apple.com/support/compare-memberships/
- Android Emulator, requisiti: https://developer.android.com/studio/run/emulator
- OSMF Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/

## Fonti ufficiali consultate (2026-09-28)

Mappe
- MapLibre GL JS: https://maplibre.org/maplibre-gl-js/docs/
- MapLibre GeolocateControl: https://maplibre.org/maplibre-gl-js/docs/API/classes/GeolocateControl/
- MapLibre React Native: https://maplibre.org/maplibre-react-native/docs/setup/getting-started e .../setup/expo
- OSMF Tile Usage Policy: https://operations.osmfoundation.org/policies/tiles/
- OpenStreetMap copyright: https://www.openstreetmap.org/copyright
- OpenFreeMap: https://openfreemap.org/ , https://openfreemap.org/quick_start/ , https://openfreemap.org/tos/
- VersaTiles: https://versatiles.org/ , https://docs.versatiles.org/
- MapTiler: https://www.maptiler.com/cloud/pricing/ , https://www.maptiler.com/terms/
- Stadia Maps: https://stadiamaps.com/pricing/
- Protomaps: https://docs.protomaps.com/

Web e PWA
- MDN Geolocation API: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
- MDN watchPosition: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation/watchPosition
- MDN PWA installabili: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- MDN attributo capture: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture
- web.dev criteri di installazione: https://web.dev/articles/install-criteria
- WebKit, web app su iOS 16.4: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/
- WebKit, policy di archiviazione: https://webkit.org/blog/14403/updates-to-storage-policy/
- WebKit, limite 7 giorni: https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/
- WebKit bug beforeinstallprompt: https://bugs.webkit.org/show_bug.cgi?id=255716
- Vite: https://vite.dev/guide/
- vite-plugin-pwa: https://vite-pwa-org.netlify.app/guide/
- Node.js release: https://nodejs.org/en/about/previous-releases

Supabase e PostGIS
- Prezzi: https://supabase.com/pricing
- React quickstart: https://supabase.com/docs/guides/getting-started/quickstarts/reactjs
- RLS: https://supabase.com/docs/guides/database/postgres/row-level-security
- API keys: https://supabase.com/docs/guides/api/api-keys
- Limiti upload: https://supabase.com/docs/guides/storage/uploads/file-limits
- Password: https://supabase.com/docs/guides/auth/password-security
- PostGIS su Supabase: https://supabase.com/docs/guides/database/extensions/postgis
- Termini: https://supabase.com/terms
- PostGIS ST_DWithin: https://postgis.net/docs/ST_DWithin.html

Expo, Apple, Capacitor
- Expo versioni: https://docs.expo.dev/versions/latest/
- Expo development build: https://docs.expo.dev/develop/development-builds/introduction/
- EAS Build: https://docs.expo.dev/build/setup/ , https://docs.expo.dev/tutorial/eas/ios-development-build-for-devices/
- Expo prezzi: https://expo.dev/pricing
- Apple requisiti Xcode: https://developer.apple.com/xcode/system-requirements/
- Apple compatibilità Tahoe: https://support.apple.com/en-us/122867
- Apple compatibilità Sequoia: https://support.apple.com/en-us/120282
- Apple membership: https://developer.apple.com/support/compare-memberships/
- Capacitor ambiente: https://capacitorjs.com/docs/getting-started/environment-setup

Hosting
- GitHub Pages limiti: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Cloudflare Pages limiti: https://developers.cloudflare.com/pages/platform/limits/
- Netlify prezzi: https://www.netlify.com/pricing/
- Vercel Hobby: https://vercel.com/docs/plans/hobby

## D30 - Segnalazioni sui punti (verifica "alla Waze")

### Decisione
Gli utenti collegati possono votare, dalla scheda di un punto, due domande: "L'acqua scorre?" (funziona / non funziona) e "È potabile?" (sì / no). Quando almeno 3 voti sono uguali, lo stato (o la potabilità) del punto cambia.

### Problema
Un punto inserito da una persona può essere sbagliato o diventare vecchio: serve un modo rapido per correggerlo senza moderatori.

### Alternative
- Calcolare il risultato nell'app: più semplice, ma ogni telefono potrebbe arrivare a un risultato diverso e si può aggirare.
- Un moderatore che approva ogni modifica: più sicuro, ma richiede una persona sempre disponibile.
- Scelta: un "trigger" nel database (database/04_segnalazioni.sql) che conta i voti.

### Motivazione
Un solo voto per utente e domanda (modificabile), soglia 3 (richiesta da Max il 26/10), regola nel database così vale per tutti i dispositivi.

### Conseguenze
- Con 3 account falsi si può cambiare lo stato di un punto: rischio noto, accettato per ora; per la potabilità l'avviso nella scheda resta sempre visibile.
- Con due risposte entrambe a 3 voti prevale quella con più voti; a parità il risultato è casuale.
- I voti non scadono: un punto cambiato da 3 voti vecchi può restare sbagliato. Da rivedere (voti recenti) più avanti.
- Gli avvisi liberi sulla mappa (sentiero chiuso, manutenzione) sono la parte 2, non ancora fatta.

## D31 - Comune e frazione letti in automatico dalle coordinate

### Decisione
Quando si aggiunge un punto, comune e frazione si compilano da soli con Nominatim (OpenStreetMap, reverse geocoding); l'utente può sempre correggerli a mano.

### Problema
Per raggruppare punti e segnalazioni per luogo servono comune e frazione, ma scriverli a mano è lento e porta a nomi diversi per lo stesso posto.

### Alternative
- Testo libero senza aiuto: nessuna dipendenza, ma dati disordinati.
- Geocoder del telefono (`expo-location`): senza server, ma risultati poco affidabili per le frazioni e diversi tra iPhone e Android.
- Scelta: Nominatim, che usa i dati OSM già alla base della mappa.

### Motivazione
Costo zero, nessuna chiave, dati OSM (licenza ODbL, già citata nei crediti). Regole del servizio rispettate: richiesta solo quando l'utente sceglie un punto (mai in background), massimo una al secondo, User-Agent che identifica l'app, cache in memoria.

### Conseguenze
- Alla pubblicazione online con molti utenti il servizio pubblico potrebbe non bastare: servirebbe un altro provider o un'istanza propria.
- Si inviano a OSM solo le coordinate del punto scelto, non la posizione dell'utente.
- Il nome della frazione dipende da come è mappato il luogo su OSM: a volte può mancare o essere il nome del comune.
- Mappatura dei campi non provata con dati reali al momento della scrittura (2026-11-09).

## D32 - Controlli sulle informazioni e blocco degli utenti (PROPOSTA, non approvata né implementata)

### Decisione
Proposta di Claude del 2026-11-09 dopo la richiesta di Max: dopo 2-3 segnalazioni CONFERMATE di dati errati lo stesso utente viene bloccato; Max chiede se si può bloccare anche il dispositivo.

### Problema
Chiunque può registrarsi (nessuna età minima) e aggiungere punti o segnalazioni false. Servono controlli sulle informazioni e una sanzione per chi le falsifica ripetutamente.

### Alternative
- **Blocco dell'account** (consigliato): fattibile con Supabase Auth, che ha già il campo `banned_until` su `auth.users`; dopo il blocco l'utente non può più accedere né scrivere.
- **Blocco del dispositivo**: non affidabile con costo zero. Gli identificatori del telefono cambiano con la reinstallazione dell'app o il ripristino (iPhone: l'identificativo per fornitore si azzera se si disinstalla l'app; Android: l'ID si azzera con il ripristino di fabbrica). L'unica soluzione solida su iPhone (DeviceCheck/App Attest) e su Android (Play Integrity) richiede, per quanto so, l'Apple Developer Program a pagamento e la pubblicazione sul Play Store: in contrasto con il budget di 0 euro. In più un identificativo del dispositivo è un dato personale: servono informativa e base giuridica, con utenti anche minorenni. DA VERIFICARE nella documentazione ufficiale prima di decidere.
- **Blocco dell'email**: facile, ma si aggira con un'altra email.

### Controlli sulle informazioni possibili (da scegliere)
1. Il punto deve essere dentro la Valle d'Aosta (già pianificato).
2. Niente punti doppi: stessa posizione (circa 10-20 m) e stesso tipo.
3. Limite di punti e segnalazioni per utente al giorno.
4. Account nuovi con limiti per le prime 24 ore, e conferma dell'email attiva.
5. Una segnalazione diventa "certificata" solo quando un amministratore (Max o Mayo) la conferma nel pannello di Supabase (stato `nuova`, `confermata`, `respinta`).
6. Dopo 2-3 segnalazioni `confermate` sullo stesso utente: blocco dell'account (`banned_until`), con i suoi punti che restano e compaiono "da controllare" (D30).

### Scelta
In attesa di decisione di Max.

### Conseguenze
- Il blocco richiede che le segnalazioni siano valutate da una persona: serve qualcuno che controlli regolarmente (Max e Mayo).
- Il blocco dell'account non impedisce di crearne un altro con un'altra email: è un freno, non una soluzione definitiva.
- Con il blocco del dispositivo si raccoglierebbero dati personali aggiuntivi: va chiesto al professore.

## D33 - Navigatore verso le fontane e i sentieri (PROPOSTA, non approvata né implementata)

### Decisione
Oggi la scheda del punto ha il pulsante "Portami qui", che apre Apple Maps (iPhone) o Google Maps (Android). Osservazione di Max (2026-11-09): molte app di navigazione non hanno tutti i sentieri che ci sono nei dati di OpenStreetMap (quelli usati dalla mappa dell'app).

### Problema
Per arrivare a una fontana su un sentiero, Apple Maps e Google Maps possono non conoscere il sentiero o proporre solo la strada più vicina; per i sentieri di montagna conviene un calcolo del percorso basato sui dati OSM con un profilo "escursionismo".

### Alternative (DA VERIFICARE nella documentazione ufficiale e nei limiti dei servizi prima di scegliere)
- Tenere "Portami qui" come ora: gratis e semplice, adatto per arrivare alla strada o al parcheggio, non garantito sui sentieri.
- Aprire un'app basata su OSM (per esempio Organic Maps o OsmAnd) quando è installata: dipende da come l'app accetta le coordinate (link di tipo `geo:` o indirizzi propri) e da cosa funziona su iPhone.
- Calcolare il percorso dentro la nostra app con un servizio di routing basato su OSM con profilo a piedi o escursionismo (esempi da valutare: OpenRouteService, Valhalla, BRouter, OSRM): servono chiave, limiti di richieste e condizioni d'uso del servizio pubblico, che potrebbero non bastare con molti utenti; alternativa è un'istanza propria, probabilmente fuori dal budget di 0 euro.

### Scelta
In attesa di decisione di Max. Per ora resta "Portami qui".

### Conseguenze
- Il navigatore dentro l'app richiede anche la posizione continua del telefono (D29/§16 sul GPS: spiegare perché, quando, cosa succede se il permesso è negato).
- I sentieri sulla mappa dipendono da come sono rappresentati nello stile OpenFreeMap: da controllare quali sentieri compaiono.

### D33 - Aggiornamento 2026-11-09: scelta di Max e verifiche sui servizi
- **Scelta di Max**: opzione 3, calcolo del percorso dentro l'app con un servizio basato su OSM. "Portami qui" resta come alternativa.
- **Verifiche fatte sulle pagine ufficiali (2026-11-09)**:
  - OpenRouteService (HeiGIT): la pagina dei limiti dell'API ospitata elenca per i profili a piedi una distanza massima di 6.000 km e non riporta limiti di richieste. Un messaggio sul forum ufficiale parla di una quota gratuita di "più di 8000 richieste al giorno" in totale, senza dettaglio per tipo di richiesta. La pagina dei piani con i limiti per ogni servizio e le condizioni d'uso non è stata letta (non raggiungibile): i limiti precisi delle indicazioni a piedi NON sono verificati.
  - GraphHopper: il piano gratuito ha 500 crediti al giorno, è solo per uso non commerciale, con "un insieme limitato di profili": non confermato che il profilo escursionismo sia incluso (un messaggio sul forum suggerisce di no).
  - Server di routing FOSSGIS: la pagina delle condizioni è protetta da un controllo anti-bot e non è stata letta.
  - BRouter: non verificato.
- **Scelta tecnica provvisoria**: OpenRouteService con profilo `foot-hiking` (escursionismo), solo come prova da confermare con i limiti reali dopo la registrazione.
- **Sicurezza**: la chiave sta nel file `.env` come `EXPO_PUBLIC_ORS_API_KEY`; le variabili `EXPO_PUBLIC_` finiscono dentro l'app e si possono estrarre. Per una pubblicazione vera la chiave dovrebbe stare su un server (per esempio una funzione di Supabase) e non nell'app.
- **Privacy**: per calcolare il percorso la posizione di partenza e il punto di arrivo vengono inviati a OpenRouteService (terza parte); l'app non li salva. Va scritto nella pagina Informazioni e nella documentazione sul GPS (§16).
- **Limiti noti**: il calcolo parte dalla posizione al momento del tocco; non c'è ancora la guida passo passo mentre si cammina, né il ricalcolo se si esce dal percorso.

### D33 - Aggiornamento 2026-11-10: navigazione a piedi/in auto, statale e satellite (PARTE DA RIFINIRE)
- **Fatto**: il percorso si sceglie con due pulsanti nella scheda del punto: A piedi (ORS `foot-hiking`) e In auto (ORS `driving-car`). In origine c'era anche "Mezzi" (apriva l'app mappe in modalità trasporto pubblico): tolto il 2026-11-16, vedi D35. C'è una navigazione passo passo (`hooks/use-navigazione.ts`, `components/scheda-navigazione.tsx`, `lib/geo.ts`): segue il GPS solo mentre è attiva, mostra la prossima indicazione, ricalcola se si resta oltre 40 m dal percorso (almeno 20 s tra un ricalcolo e l'altro), segnala l'arrivo sotto i 25 m. La posizione resta in memoria e viene mandata a ORS solo per calcolare o ricalcolare il percorso.
- **Verificato da Max sul telefono**: il percorso viene calcolato e disegnato; la schermata di navigazione si apre (indicazione in alto, riepilogo in basso, "Termina"). NON verificato: camminando davvero (avanzamento dei passi, ricalcolo, arrivo), modalità in auto.
- **PROBLEMA APERTO - percorso a piedi sulla statale**: il percorso di prova (circa 15,5 km, SS26) passa sulla statale. Il codice (`lib/percorso.ts`) riconosce i tratti "State Road" (tipo 1 di ORS = strade OSM primary/trunk) e, se sono più di 30 m, riprova fino a 3 volte con zone da evitare; l'avviso arancione dovrebbe comparire nella scheda. Non è confermato che il ricalcolo funzioni: il percorso è rimasto lo stesso. Aggiunti messaggi `[percorso]` nel Terminale di Expo per capire la causa (non ancora letti).
- **Controllo sui dati OSM (strumenti/mappa_sentieri.py, calcolo fatto da Claude sui dati scaricati il 2026-11-10)**: tra Aosta e Verrès esiste nei dati OSM un percorso senza primary/trunk/motorway di circa 42,1 km (contro 15,5 km sulla SS26). Il calcolo usa anche strade di servizio e sterrate che potrebbero essere private: NON verificato. Quindi evitare la statale è possibile nei dati, ma costa quasi il triplo di strada.
- **Dubbio sul tragitto locale**: in un punto di prova il percorso fa un giro invece di usare un marciapiede visibile sulla mappa; ipotesi (non verificate): marciapiede non collegato nei dati OSM.
- **Opzioni discusse, non decise**: (1) limite di distanza per il percorso a piedi (es. 5 km) con suggerimento di auto; (2) avviso rosso più forte con conferma prima di avviare; (3) calcolo proprio sui dati OSM con server/PostGIS. Consigliate 1+2, in attesa di Max.

### D34 - Foto satellitari (2026-11-10)
## Decisione
Pulsante "Satellite" nel menu a ventaglio che mostra foto satellitari al posto della mappa disegnata.
## Problema
La mappa di OpenFreeMap non ha immagini satellitari.
## Alternative
Sentinel-2 cloudless di EOX (licenza CC BY-NC-SA 4.0 per uso non commerciale e didattico, attribuzione obbligatoria); Esri World Imagery (foto più nitide, condizioni d'uso per app di terzi NON verificate); fonti regionali della Valle d'Aosta (non cercate).
## Scelta
EOX `s2cloudless-2025_3857`, con l'attribuzione nel pulsante "i" della mappa.
## Motivazione
Licenza verificata sulla pagina ufficiale e adatta a un progetto scolastico.
## Conseguenze
Risoluzione circa 10 m per pixel: oltre lo zoom 14 l'immagine si ingrandisce e diventa sfocata, quindi non basta per vedere una singola fontana. Se l'app diventasse commerciale servirebbe un'altra licenza. NON ancora provato sul telefono.

### D34 - Aggiornamento 2026-11-12: satellite più nitido, rilievo 3D, luoghi toccabili, foto (NON ancora tutto provato)
- **Satellite nitido**: sopra Sentinel-2 (10 m per pixel, sfocato) sono aggiunte le ortofoto nazionali AGEA 2022, 2023, 2024 (WMTS `geoportale.agea.gov.it/image/rest/services/AgEA/Ortofoto_AgEA_<anno>/ImageServer/WMTS`, livello `AgEA_Ortofoto_AgEA_<anno>`, GoogleMapsCompatible, zoom fino a 18, circa 40 cm per pixel). Licenza CC BY 4.0 letta su fonti secondarie (geocorsi.it, repository GitHub, rivistageomedia.it); attribuzione "© AGEA – Agenzia per le Erogazioni in Agricoltura" mostrata nella mappa. NON verificato: copertura della Valle d'Aosta per ciascun anno; condizioni di uso continuo da app (la pagina delle note legali di AGEA non è leggibile in automatico). Il servizio regionale VdA ha le ortofoto 2024 (CC BY) solo come file da scaricare, non come mappa a tasselli.
- **Rilievo 3D**: pulsante "3D" (MapLibre 4.7.1, `setTerrain`) con quote da Terrain Tiles su AWS Open Data (`s3.amazonaws.com/elevation-tiles-prod/terrarium`, formato Terrarium, zoom fino a 15, circa 12 m di risoluzione); nessuna chiave, nessuna garanzia di servizio (SLA); attribuzione Mapzen/Tilezen e EU-DEM (Copernicus) nella mappa. Gli edifici in 3D dipendono dallo stile OpenFreeMap Liberty: NON verificato che li mostri in Valle d'Aosta. Prestazioni sul telefono non provate.
- **Luoghi toccabili**: toccando un luogo della mappa di base (livello `poi` di OpenFreeMap) compare una scheda con nome, categoria e percorso a piedi / in auto / mezzi. "Più informazioni" (solo se premuto) chiede a Nominatim orari, telefono, sito e indirizzo cercando per nome in un riquadro di circa 100 m (`extratags=1`); le informazioni dipendono da cosa è scritto in OpenStreetMap e possono mancare. Alla richiesta partono il nome del luogo e le sue coordinate, non la posizione dell'utente. Le proprietà dei luoghi vengono scritte nel Terminale di Expo (`[mappa] luogo`) per capire che dati offre la mappa.
- **Foto dei punti**: bucket Supabase `foto-punti` (pubblico, JPEG, 2 MB), tabella `foto_punti` (`database/11_foto_punti.sql`); foto ridotta a 1280 px più miniatura da 400 px; massimo 5 per punto e 10 al giorno per utente; scatto solo con la fotocamera e solo entro 50 m dal punto (GPS letto una sola volta e non salvato); obbligatoria quando si aggiunge un punto (solo controllo nell'app, il database non la impone). Provata da Max sul telefono: "funziona perfettamente". Non verificato se la ricodifica elimini i dati di posizione (EXIF) della foto.
- **Accesso "strada e sentiero"**: nuovo valore `entrambi` per "Come si raggiunge" (`database/12_accesso_entrambi.sql`).

## D36 - Statale a piedi: avviso, distanza e percorso alternativo (2026-11-16; provata sul telefono da Max, funziona)

### Problema
A piedi il percorso può passare sulla statale, dove spesso manca il marciapiede (PS-003). OpenRouteService non ha un controllo "evita la statale" per i percorsi a piedi, e i dati OpenStreetMap sui marciapiedi sono troppo incompleti per decidere "passa solo dove c'è il marciapiede": misura del 2026-11-16 con `strumenti/marciapiedi_statali.py` (918 tratti, 160,9 km): marciapiede presente 3,8%, separato 0,5%, assente 4,8%, non indicato 91,0%.

### Alternative
- Passare dalla statale solo dove c'è il marciapiede (scartata: dati insufficienti).
- Avvisare sempre e lasciare scegliere all'utente tra percorso diretto e percorso alternativo, anche se più lungo (scelta).
- Aggiungere i marciapiedi mancanti su OpenStreetMap con i nostri rilievi (scelta, come lavoro a parte, da fare).

### Scelta
Max (2026-11-16): avviso quando si passa sulla statale, con avviso forte sui tratti lunghi e la scritta di quanta strada c'è da percorrere; dare sempre anche il percorso alternativo (anche se più lungo) e lasciare scegliere all'utente; aggiungere i marciapiedi mancanti con i nostri rilievi.
Nel codice: `calcolaPercorso` restituisce il percorso diretto e, se passa sulla statale per più di 30 m, un'alternativa che la evita il più possibile (fino a 3 ricalcoli). Avviso forte se la statale è almeno 1 km in tutto o un singolo tratto è almeno 500 m. La scheda mostra i metri totali e il tratto più lungo, e un pulsante per passare da un percorso all'altro.

### Motivazione
Il servizio non sa se c'è il marciapiede: l'app può dire quanta statale c'è, ma la scelta di passare o no è dell'utente.

### Conseguenze
- Se ORS non trova un'alternativa, l'app mostra solo il percorso diretto con l'avviso.
- Il riconoscimento della statale dipende dai dati OpenStreetMap di ORS: può mancare qualche tratto.
- Ogni alternativa costa fino a 3 richieste in più a ORS (limite giornaliero gratuito).
- File: `lib/percorso.ts`, `components/scheda-percorso.tsx`, `app/index.tsx`. Compila (tsc senza errori nuovi); provata da Max sul telefono.
- I marciapiedi su OpenStreetMap: lavoro separato, non iniziato.

### D36 - Aggiornamento 2026-12-16: prima il percorso senza statale, e verso qualsiasi punto (richiesta di Max; provato sul telefono da Max)
- **Cosa cambia**: a piedi l'app propone subito il percorso su sentieri e strade secondarie; quello diretto sulla statale resta come seconda scelta. Prima era il contrario.
- **Punto qualsiasi**: tenendo premuto mezzo secondo sulla mappa si apre una scheda con "A piedi" e "In auto". La posizione si chiede solo quando si tocca uno dei due pulsanti.
- **Metodo corretto**: le zone da evitare ora coprono solo la parte centrale di ogni pezzetto di statale. Prima coprivano anche gli incroci e quindi bloccavano gli attraversamenti e le stradine laterali. I tratti sotto i 30 m contano come attraversamenti. Tentativi da 3 a 6.
- **Misura** (simulazione di Claude sui dati OSM Aosta-Verrès, 40 percorsi casuali tra 0,8 e 8 km in linea d'aria che nel percorso diretto usano più di 200 m di statale): statale media 565 m nel percorso diretto, 198 m col metodo vecchio, 63 m col nuovo; lunghezza media 6,0 / 6,8 / 7,2 km; quasi senza statale (50 m o meno) 27 su 40 prima, 33 su 40 ora.
- **Limiti**: la simulazione usa pesi scelti da noi, non quelli veri di OpenRouteService. La statale non si può sempre evitare: in quel caso resta l'avviso. Fino a 7 richieste per percorso (in media circa 3). Se il punto è lontano da sentieri e strade, il percorso finisce prima e la scheda dice quanto manca.

## D37 - Blocco degli utenti e valutazione delle segnalazioni (APPROVATA 2026-11-16; database eseguito e provato, app non ancora provata)
Sostituisce la proposta D32.

### Decisione
- Ogni segnalazione di un utente viene valutata da un amministratore (Max o Mayo) dal pannello di Supabase: stato `nuova`, `confermata`, `respinta`.
- Utente segnalato: blocco di 1 mese con 3 segnalazioni confermate da 3 persone diverse.
- Segnalante: blocco di 1 mese quando 3 sue segnalazioni contro lo stesso account sono state respinte.
- Utente bloccato: può accedere e guardare la mappa; non può aggiungere punti, foto, segnalazioni, voti, avvisi.
- Dopo un blocco il conteggio riparte.
- Avvisi email (stesso servizio Google Apps Script) per segnalazioni di utenti, di foto e per ogni blocco.

### Alternative
Impedire l'accesso (non scelto); contare 3 conferme anche dalla stessa persona; 3 respinte in totale; bloccare il dispositivo (D32: non affidabile a costo zero).

### Scelta e motivazione
Le risposte di Max del 2026-11-16. I blocchi stanno in una tabella `blocchi` separata, non in `profili`, perché ognuno può modificare il proprio profilo e si toglierebbe il blocco da solo.

### Conseguenze e limiti
- File: `database/14_ban_e_valutazione_segnalazioni.sql`, `app-mobile/src/hooks/use-blocco.ts`, messaggi nell'app (Aggiungi, Avviso, foto, segnalazioni).
- Chi viene bloccato può eludere il blocco registrando un altro account (o eliminando l'account e rifacendolo): non è risolto.
- Le segnalazioni delle foto non contano per il blocco degli utenti: sono solo un avviso agli admin.
- Dopo il SQL, una persona può fare più segnalazioni contro lo stesso account, ma una sola alla volta in attesa.
- Provato il 2026-11-16 con `database/prove/14_prova_blocchi.sql` (utenti finti, tutto annullato): 9 controlli su 9 superati (conferme, respinte, stessa persona, segnalazione in attesa doppia, avviso bloccato/non bloccato). NON provati: il messaggio nell'app e l'arrivo delle email.

## D38 - Confine vero della Valle d'Aosta (2026-11-16; app: Mayo, provata su iPhone; database: database eseguito e provato 14/14; app di Mayo provata su iPhone; dopo il merge Max vede la linea del confine sulla mappa)

### Problema
Il controllo "il punto è in Valle d'Aosta?" usava un rettangolo (lat 45.46-45.99, lon 6.80-7.95, file 09 e 10): includeva zone di Piemonte, Svizzera e Francia.

### Alternative
- Tenere il rettangolo (semplice, ma impreciso).
- Confine vero nell'app e nel database (PostGIS) con lo stesso contorno.
- Confine ad alta precisione (file molto più pesante, poco utile per il nostro scopo).

### Scelta
Contorno ISTAT (limiti amministrativi 2026, licenza CC BY 4.0) tramite openpolis, semplificato a 100 m (279 punti). Mayo lo ha messo nell'app (`confine-vda.ts`, `confini.ts`, linea tratteggiata sulla mappa). Max ha scritto `database/15_confine_vero_postgis.sql`: funzione `dentro_valle_daosta(lat, lon)` con PostGIS, che sostituisce i vincoli del rettangolo su `punti` e `avvisi`.

### Motivazione
Il controllo fatto dal database è quello che conta davvero (l'app si può aggirare). Lo stesso contorno in app e database dà risultati coerenti.

### Conseguenze
- Confine vero della Valle d'Aosta: dati ISTAT 2026 (CC BY 4.0) via openpolis, semplificati a 100 m (279 punti). Il controllo può differire fino a circa 100 m dal confine ufficiale e non è un'indicazione legale; il database ha ancora il rettangolo finché non c'è il controllo PostGIS (file 15).
- Il file 15 si ferma con un errore se esistono già punti o avvisi fuori dal confine vero, senza cambiare nulla.
- Il contorno è duplicato (TypeScript e SQL): se cambia, va aggiornato in entrambi.
- Provato il 2026-11-16 con `database/prove/15_prova_confine.sql`: 14 località su 14 corrette (risultati attesi calcolati in Python con un altro metodo). Le località sono lontane dal confine tranne Cervinia: la precisione vicino al bordo non è misurata.

## D39 - Colori raccolti in un solo punto (2026-11-16; provata sul telefono da Max, funziona)

### Problema
Nel codice c'erano circa 15 colori scritti a mano in molti file: cambiare l'aspetto dell'app voleva dire modificare decine di righe.

### Alternative
- Lasciare i colori sparsi.
- Raccoglierli in `constants/theme.ts` con il nome del loro ruolo, senza cambiare l'aspetto (scelta).
- Cambiare subito la palette (rimandato: prima si sceglie la palette, poi si applica).

### Scelta
Oggetto `Palette` in `constants/theme.ts` organizzato secondo la regola 60-30-10: 60% superfici neutre, 30% colore secondario (blu scuro `#18395a`), 10% accento (`#2563eb`); avvisi e pericoli come colori di servizio. Sostituiti 162 usi in 15 file con `Palette.<nome>`.

### Conseguenze
- Aspetto invariato: i valori sono gli stessi di prima.
- Esclusi: la mappa (`mappa.tsx`, colori dentro la pagina web della mappa), i colori dei marker, il tema chiaro/scuro del modello iniziale e alcuni colori usati una sola volta.
- Prossimo passo: scegliere una palette (accento più distinto dal blu scuro) e cambiare solo i valori di `Palette`.

## D40 - Nessuna età minima per usare l'app (2026-11-16)

### Decisione
Possono registrarsi e usare l'app anche i minorenni, senza verifica dell'età. Motivo dato da Max: non c'è niente di rischioso che possano fare. (Coerente con la risposta già riferita il 2026-10-26: "non c'è un'età minima", `docs/01_PROGETTO.md` §19.)

### Problema
Servizi e leggi possono porre limiti d'età; l'app ha account, contenuti pubblici e foto.

### Alternative
- Età minima con dichiarazione al momento della registrazione.
- Verifica dell'età (costosa e invasiva: non adatta).
- Nessuna età minima (scelta).

### Cosa può fare un utente (verificato leggendo i file SQL e l'app)
- Può: aggiungere punti (nome, descrizione e nota di testo libero), votare, creare avvisi con una nota, caricare foto, segnalare utenti, punti e foto, scegliere un nome utente pubblico.
- Non può: scrivere messaggi privati agli altri, chattare, vedere email o posizione degli altri, contattare altri utenti. L'email non è pubblica e la posizione non viene salvata.

### Motivazione
Non esistono funzioni di contatto tra utenti, quindi i rischi tipici per i minori (contatti con sconosciuti) non ci sono. I rischi che restano riguardano i contenuti pubblici, non il contatto.

### Conseguenze e limiti (onestà)
- "Niente da fare" non è del tutto esatto: restano testo libero, nome utente pubblico e foto. Le foto possono mostrare persone riconoscibili, anche minorenni; mitigazione: segnalazione delle foto (motivo "persone riconoscibili"), blocchi, valutazione degli admin. La moderazione è manuale e non immediata.
- Da verificare con il docente e per la pubblicazione: se l'informativa privacy e la base giuridica richiedono un'età per il consenso (in Italia la soglia per i servizi online dovrebbe essere 14 anni: informazione NON verificata sulla fonte ufficiale).
- Il requisito dei 18 anni di OpenFreeMap (D08) riguarda **chi integra il servizio**, cioè voi sviluppatori, non gli utenti: questa decisione non lo risolve ed è ancora aperto verso il docente.
- Se in futuro si aggiunge qualunque funzione di contatto tra utenti (commenti, messaggi), questa decisione va riaperta.

### D40 - Aggiornamento 2026-11-25: età minima autodichiarata (14 anni)
- **Scelta di Max**: alla registrazione c'è una casella "Dichiaro di avere almeno 14 anni"; senza la casella non ci si registra. Scartate le soglie 16 e 18 e il consenso del genitore.
- **Cosa cambia rispetto a prima**: D40 diceva "nessuna età minima". Ora c'è una soglia dichiarata, ma **non verificata e non salvata** (nessuna data di nascita nel database): meno dati raccolti.
- **Limiti**: chiunque può spuntare la casella senza avere 14 anni; vale solo per le nuove registrazioni, gli account già esistenti non sono stati toccati; il valore 14 è la soglia che credo valga in Italia per il consenso online, ma **non è verificato su una fonte ufficiale**: da confermare con il docente prima di pubblicare.
- **File**: `app/profilo.tsx` (costante `ETA_MINIMA`), `app/informazioni.tsx` (sezione "Età"). Compila; NON ancora provato sul telefono.
- **Resta aperto**: il requisito dei 18 anni di OpenFreeMap per chi integra il servizio (D08).

## D41 - IA sulle foto (2026-11-25; scelta di direzione, NON implementata)

### Decisione
Controllare le foto con modelli di intelligenza artificiale che girano sul telefono, in due passi: prima "ci sono persone?" con un modello già pronto; poi "è una fontana?" con un modello allenato da noi.

### Problema
Le foto possono mostrare persone riconoscibili o non c'entrare con il punto; oggi l'unico controllo sono le segnalazioni, manuali e lente.

### Alternative
- Solo segnalazioni (stato attuale).
- Solo modello fontana allenato da noi; tutto insieme; controllo sul server (più costoso).
- Scelta: persone con modello già pronto (passo 1), poi modello fontana allenato (passo 2).

### Motivazione
Il passo 1 non richiede dati né allenamento e la foto non esce dal telefono. Il passo 2 è un buon argomento di studio ma richiede molte foto classificate.

### Conseguenze e limiti
- Il controllo avvisa ("sembra che ci siano persone: caricare lo stesso?"), non blocca: sul telefono può essere aggirato e sbaglia.
- I modelli sul telefono richiedono probabilmente una versione dell'app costruita a parte (non Expo Go): DA VERIFICARE nella documentazione prima di implementare.
- Da fare prima di implementare: verificare tecnologia, licenze e costi (regola 13), scegliere il modello, definire quante foto servono per il passo 2.
- Il passo 1 ha avuto solo la direzione approvata: nessun codice scritto.

### D41 - Verifica della tecnologia per il passo 1 (2026-11-25)
- **Cosa si può controllare davvero**: le *facce* (persone riconoscibili), non "una persona di spalle o lontana". È comunque la parte che conta per la privacy.
- **Candidato**: `@infinitered/react-native-mlkit-face-detection` (usa ML Kit di Google), licenza MIT (verificata su npm), versione 5.0.0, ultimo aggiornamento 2025-11-17. Funziona su una foto salvata sul telefono (indirizzo locale), che è quello che ci dà il selettore delle foto. Documentazione: docs.infinite.red/react-native-mlkit.
- **Alternativa più generale** (riconosce anche persone intere, ma richiede un modello `.tflite` e più codice): `react-native-fast-tflite` (MIT, versione 3.0.1, aggiornata 2026-04-21).
- **Verificato**: pacchetti esistenti, licenza MIT, nessun costo, input da file locale.
- **NON verificato**: compatibilità con il nostro Expo SDK 58 e React Native 0.88 (l'ultimo aggiornamento del pacchetto è di un anno fa); piattaforme iOS e Android supportate (la pagina non lo dice); se i dati restano sul telefono (la pagina non lo conferma: è la mia aspettativa per ML Kit, da controllare); termini di Google per ML Kit.
- **Conseguenza pratica**: è un modulo nativo, quindi **non funziona in Expo Go**; serve una versione dell'app costruita a parte (`npx expo run:ios` / `run:android`, con Xcode o Android Studio). Se il codice entra nel ramo `dev-studente-A`, chi apre l'app con Expo Go potrebbe vedere un errore: per questo il primo tentativo va fatto su un ramo separato.
- **Passo proposto**: prova su ramo `prova-ia-foto`: installare il pacchetto, costruire l'app di sviluppo, controllare 3-4 foto (con e senza volti). Se funziona si porta nel ramo principale; se no si scarta senza danni.


## D42 - Sentieri ufficiali come livello della mappa (2026-12-16; richiesta da Max, provata sul telefono da Max; da confermare con Mayo)

### Problema
Mostrare sulla mappa i sentieri ufficiali della Regione senza rallentare l'avvio dell'app.

### Alternative
- Scaricare i sentieri da Supabase: aggiornabili senza una nuova versione dell'app, ma serve internet e consuma traffico.
- Mettere il GeoJSON completo nell'app: semplice, ma 2,9 MB.
- Mettere nell'app un file compresso con solo segnavia, difficoltà e linea: 0,5 MB (scelta).

### Scelta
Pulsante 🥾 sotto "3D", indipendente dal satellite. Il file `app-mobile/src/data/sentieri-vda.json` è creato da `strumenti/sentieri_geojson.py`. La pagina della mappa chiede i dati all'app solo la prima volta che si accende il livello.

### Motivazione
I sentieri cambiano di rado. I colori seguono la difficoltà (T, E, EE, EEA); dove due sentieri si sovrappongono si vede il più difficile, per prudenza.

### Conseguenze e limiti
- Per aggiornare i sentieri bisogna rieseguire lo script e distribuire di nuovo l'app.
- I sentieri si possono toccare (scheda con i dati) e si può mettere un avviso sulla loro linea. L'avviso salva solo le coordinate, non il collegamento al sentiero.
- Per i sentieri divisi in più pezzi (`TDB_S1`, `25_S9`) i tempi non si mostrano, perché ogni pezzo riporta il tempo totale.
- L'app non sa se un sentiero è chiuso: c'è un avviso nella schermata Informazioni.
- Il percorso a piedi continua a usare OpenRouteService, non questi sentieri (vedi D33).

## D43 - Stile unico dell'interfaccia, senza emoji (2026-12-16; richiesta e approvata da Max; da confermare con Mayo)

### Problema
L'interfaccia sembrava generica: emoji usate come icone, una striscia colorata a sinistra su ogni scheda, molti pulsanti tutti pieni, pillole colorate ovunque, colori e arrotondamenti scelti caso per caso.

### Alternative
- Togliere solo le emoji.
- Ridisegnare tutto da capo.
- Rifinire quello che c'è con pezzi comuni (scelta).

### Scelta
- `components/icona.tsx`: icone di sistema con `expo-symbols` (già installato): SF Symbols su iPhone, Material Symbols su Android.
- `components/pulsante.tsx`: un solo pulsante in tre tipi (principale, secondario, pericolo). In ogni gruppo una sola azione è piena.
- `components/scheda.tsx`: riquadro uguale per tutte le schede, con la X per chiudere.
- `Raggio` in `constants/theme.ts`: tre arrotondamenti. Nuovi colori di servizio in `Palette`.
- Le icone disegnate dei punti d'acqua sulla mappa restano come sono (scelta di Max).

### Motivazione
Le emoji cambiano aspetto da un telefono all'altro e non seguono i nostri colori. Con i pezzi comuni si cambia lo stile in un punto solo.

### Conseguenze
- Per aggiungere un'icona si aggiunge una riga in `icona.tsx`.
- I colori principali non sono cambiati: la scelta di una nuova palette resta aperta (D39).
- Aggiornamento 2026-12-17 (richiesta di Max): rimessi gli azzurri tolti con questa modifica, ora in `Palette` come `cielo` e `suScuro`. Forme e icone restano quelle di D43; i colori dei comandi sono in D45.
- Logo e schermata d'avvio sono ancora quelli del modello Expo: non toccati, da decidere.

## D44 - Foto aggiornate dei punti (2026-12-16; richiesta da Max; database eseguito; Max riferisce "fatto" (Supabase e telefono), senza dettagli; da confermare con Mayo)

### Problema
Le foto erano nascoste sotto "Maggiori informazioni", un punto nuovo ne aveva una sola e, arrivati a 5, nessuno poteva più aggiungerne: se una fontana veniva rifatta restavano le foto vecchie.

### Alternative
- Sostituire la foto più vecchia con quella nuova: semplice, ma chiunque potrebbe cancellare le foto degli altri.
- Far approvare ogni foto da Max o Mayo: più sicuro, ma lento e manuale.
- Aggiungere la foto nuova in cima alla fila e tenere le vecchie (scelta).

### Scelta
Colonna `cambiamento` in `foto_punti` (`database/16_foto_aggiornate.sql`): rifatta, danneggiata, non c'è più, altro. Limiti: una foto aggiornata al giorno per utente sullo stesso punto, 15 foto in tutto per punto.

### Motivazione
Si vede subito com'è il punto adesso e si conserva la sua storia. Il database controlla i limiti, perché l'app si può aggirare.

### Conseguenze
- La foto aggiornata non cambia da sola i dati del punto: per "funziona / non funziona" restano i voti.
- A 15 foto serve che un amministratore ne tolga qualcuna dal pannello di Supabase.
- Più foto = più spazio e traffico (piano gratuito: 1 GB e 5 GB, verificati il 2026-11-11). Le miniature ora si caricano a ogni apertura della scheda.
- Prima di eseguire il file 16 l'app funziona: solo le foto aggiornate danno errore.

## D45 - Colori più vivi per i comandi principali (2026-12-17; richiesta da Max; Max riferisce "fatto" (Supabase e telefono), senza dettagli; da confermare con Mayo)

### Problema
Il blu dei pulsanti (`#2563eb`) era vicino al blu scuro dei titoli: i comandi più usati non spiccavano. I cerchi dei gruppi di fontane avevano il bordo bianco.

### Alternative
- Turchese scuro con scritte bianche: leggibile ma spento.
- Colorare tutti i pulsanti: se tutto spicca, non spicca niente.
- Turchese vivo con scritte blu scuro, solo sull'azione principale (scelta).

### Scelta
- `accento` diventa `#22d3ee`: pulsante del menu, "Aggiungi" e tutti i pulsanti principali.
- "Dove sono" usa il blu del pallino GPS (`posizione`), "Avviso" l'arancione degli avvisi sulla mappa (`avvisoVivo`).
- Cerchi dei gruppi: bordo turchese, con un filo bianco esterno per staccarli dal satellite.

### Motivazione
Sul turchese il blu scuro ha contrasto 6,6:1 (minimo consigliato WCAG 4,5:1), il bianco solo 1,8:1. Il turchese non somiglia a verde, rosso e grigio dei segnaposti.

### Conseguenze
- Sul turchese non si scrive mai in bianco. Link e percorso restano blu.
- Il bordo dei gruppi è uguale per tutti: non dice se l'acqua è potabile.
- Nella mappa (`mappa.tsx`) il turchese è scritto a mano: se cambia `accento`, va cambiato anche lì.

## D46 - Confine dettagliato ISTAT (2026-12-17; superata lo stesso giorno da D47, mai pubblicata)

### Problema
Il contorno di D38 era semplificato a circa 100 m (279 punti): da vicino la linea tagliava le curve e il controllo sbagliava vicino al bordo.

### Alternative
- Tenere il contorno semplificato.
- Semplificare meno (per esempio 10 m, 711 punti): risparmia pochi KB.
- Usare tutti i punti del file ISTAT (scelta): D38 lo riteneva molto pesante, ma sono solo 1058 punti, circa 20 KB.

### Scelta
`strumenti/confine_vda.py` crea dallo stesso file sia `confine-vda.ts` (app) sia `database/17_confine_dettagliato.sql`. Sulla mappa la linea ha un bordo bianco.

### Motivazione
Su 3000 punti a 5, 20 e 50 m dal contorno ISTAT, quello vecchio ne sbagliava 872, il nuovo 12 (per l'arrotondamento a circa 1 m).

### Conseguenze
- Finché il file 17 non è eseguito, app e database usano contorni diversi: un punto entro circa 100 m dal bordo può essere accettato dall'app e rifiutato dal database.
- Il file 17 si ferma senza cambiare nulla se un punto o un avviso già salvato è fuori dal nuovo contorno.
- Resta un limite della fonte: ISTAT pubblica una versione generalizzata. Non è un'indicazione legale.

## D47 - Confine da OpenStreetMap (2026-12-17; richiesta da Max; Max riferisce "fatto" (Supabase e telefono), senza dettagli; da confermare con Mayo)

### Problema
Il contorno ISTAT di D46 è semplificato all'origine (un punto ogni 292 m): non segue precisamente il confine.

### Alternative
- Restare con ISTAT.
- Limiti ufficiali della Regione (SCT Outil): la fonte più autorevole, ma servono registrazione e SPID.
- OpenStreetMap (scelta): libero, un punto ogni 46 m, stessi dati della mappa di base.

### Scelta
`strumenti/scarica_confine_osm.py` scarica il contorno (relazione 45155, 7256 punti) in `dati-confine/confine_osm.geojson`; `strumenti/confine_vda.py` ne crea la versione per l'app e il file SQL 17, rifatto.

### Motivazione
Differenza tra i due contorni: metà del confine entro 29 m, il 90% entro 126 m, massimo 431 m. Controllo indipendente con i sentieri ufficiali della Regione: oltre 50 m fuori dal contorno ne restano 0,9 km con OpenStreetMap e 2,4 km con ISTAT. È un indizio, non una prova.

### Conseguenze
- Licenza ODbL: va citato OpenStreetMap (fatto in Informazioni) e il contorno derivato resta ODbL.
- Il file dell'app passa da 20 a 137 KB.
- Non è un'indicazione legale. Se si ottengono i dati della Regione si possono confrontare.
- Il file 17 va eseguito ogni volta che si rigenera il contorno, altrimenti app e database danno risposte diverse vicino al bordo.

## D48 - Voti anonimi (2026-12-17; richiesta da Max; da confermare con Mayo)

### Problema
La tabella `segnalazioni` era leggibile da tutti, anche senza account, con autore e data di ogni voto: si poteva capire dove era stata una persona. Era contro SEC-013.

### Alternative
- Nascondere solo la colonna autore: l'app però ne ha bisogno per mostrare a ognuno i propri voti.
- Far leggere a ognuno solo i propri voti e dare i totali con una funzione (scelta).

### Scelta
`database/18_voti_privati.sql`: nuova regola di lettura e funzione `voti_punto(punto)`, che restituisce solo risposta e numero di voti.

### Conseguenze
- Una versione dell'app precedente a questa modifica mostra solo i propri voti, non i totali: app e database vanno aggiornati insieme.
- Con un solo voto il totale rivela cosa è stato votato, ma non da chi.
- SEC-013 resta non rispettato per l'autore dei **punti** e delle **foto** (`punti.autore`, `foto_punti.autore` sono pubblici, e per i punti l'app mostra il nome utente). Da decidere: cambiare il requisito o il database.

## D49 - Traguardi (2026-12-17; richiesta da Max; da confermare con Mayo)

### Problema
Rendere l'app più simile a un gioco, per invogliare ad aggiungere e verificare fontane.

### Alternative
- Classifica pubblica: scartata, spinge a inserire dati falsi, e qui si parla di acqua potabile.
- Traguardo "Fotoreporter": scartato da Max, la foto è già obbligatoria.
- Traguardi personali calcolati dai dati che ci sono già (scelta).

### Scelta
Elenco in `lib/traguardi.ts`, conteggi in `hooks/use-traguardi.ts`. Non si salva nulla di nuovo: si conta ogni volta che si apre il Profilo.

### Conseguenze
- "Sentinella" conta le fontane diverse, qualunque sia la risposta: non si premia chi dice "potabile".
- Se un punto viene eliminato il conteggio scende, quindi un traguardo può tornare non raggiunto.

## D50 - Passaporto con i timbri (2026-12-17; richiesta da Max; da confermare con Mayo)

### Problema
Collezionare le fontane visitate, in modo che il timbro valga davvero come "ci sono stato".

### Alternative
- Solo posizione GPS: scartata da Max, basterebbe trovarsi nell'area.
- Foto pubblica insieme a quelle del punto: consumerebbe i 5 posti disponibili e mostrerebbe a tutti chi è stato lì.
- Posizione entro 50 m più una foto scattata sul momento, privata (scelta).

### Scelta
`database/19_timbri.sql`: tabella `timbri` (utente, punto, giorno) e contenitore privato `timbri` per le foto. Il database accetta il timbro solo se la foto di quel punto è già stata caricata. Nell'app: `lib/timbri.ts`, `timbra-punto.tsx`, `passaporto.tsx`.

### Motivazione
Con la regola nel database, il timbro senza foto è impossibile anche per chi non passa dall'app. Le foto sono ridotte a 400 px per occupare poco spazio.

### Conseguenze e limiti
- Nessuno controlla che nella foto ci sia davvero la fontana: lo potrebbe fare in futuro il modello di D41.
- I 50 m sono controllati solo dal telefono: un utente esperto può aggirarli. È accettabile perché il passaporto è personale.
- Nella tabella c'è solo il giorno, ma Supabase registra anche l'ora di caricamento di ogni file.
- Le foto si cancellano dall'app prima di eliminare l'account. Se invece viene eliminato un punto, la foto del timbro resta nel contenitore.
