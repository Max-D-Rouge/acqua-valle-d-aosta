# Diario di sviluppo

Solo attività realmente svolte. I dati mancanti sono da compilare.

---

## 2026-09-28 - FASE 0: Analisi

- Sviluppatore: Max (Mac). Secondo studente: da compilare.
- Obiettivo: analizzare l'architettura proposta e produrre una proposta tecnica.
- Attività svolte: verifica sulla documentazione ufficiale di MapLibre (Expo), policy tile OSM, limiti Supabase Free, PostGIS su Supabase, expo-location, requisiti dei development build, OpenFreeMap, MapTiler.
- File creati: README.md, DECISIONI_TECNICHE.md, DIARIO_SVILUPPO.md, CHANGELOG.md, docs/01_PROGETTO.md
- File modificati: nessuno
- Problemi: MapLibre non funziona in Expo Go, quindi serve un development build. Le istruzioni permanenti e il messaggio iniziale avevano numerazioni dei documenti diverse.
- Soluzione: DT-002 con condizione aperta; DT-006 per la numerazione.
- Alternative: vedi DECISIONI_TECNICHE.md
- Cosa abbiamo imparato: differenza tra dati OSM, tile, stile e libreria MapLibre; limiti del piano gratuito Supabase.
- Test effettuati: nessuno (nessun codice esiste)
- Risultato: proposta tecnica e documenti iniziali. Le decisioni delegate vanno confermate dal secondo studente.
- Commit Git: nessuno (il repository non è ancora stato creato)
- Attività successive: confermare le decisioni con il secondo studente, verificare il suo computer, poi FASE 1 (Git/GitHub).

---

## 2026-09-28 - FASE 0: nuovo requisito multipiattaforma

- Sviluppatore: Max.
- Obiettivo: adattare l'architettura al requisito "Windows, Linux, macOS, iOS, Android".
- Attività svolte: verifica che MapLibre React Native supporti solo Android e iOS; verifica di MapLibre GL JS, Geolocation API (solo HTTPS, permesso utente) e PWA (MDN).
- File modificati: DECISIONI_TECNICHE.md (DT-001 e DT-002 sostituite, aggiunte DT-008, DT-009, DT-010), docs/01_PROGETTO.md.
- Problemi: React Native + MapLibre nativo non copre desktop.
- Soluzione: DT-008, web app PWA con React, TypeScript, MapLibre GL JS e Supabase.
- Test effettuati: nessuno (nessun codice).
- Commit Git: nessuno.
- Attività successive: conferma del secondo studente; poi FASE 1 (Git/GitHub).

---

## 2026-09-28 - FASE 0: allineamento con la chat dello studente Windows

- Fonte: resoconto incollato da Max, NON verificato direttamente. La seconda chat non ha creato file né codice.
- Informazioni riferite: secondo studente su Windows, senza account GitHub e senza Git installato; scadenza aprile 2027; struttura a 12 documenti confermata da lui; accetta DT-008 e le scelte su Supabase, PostGIS, OpenFreeMap.
- Rischi aperti: docente da consultare (PWA come "app", Supabase come backend); limiti PWA su iOS; hosting e versioni; conferma delle decisioni delegate da parte dello studente Windows; assegnazione Studente A/B ancora da fare.
- File modificati: DECISIONI_TECNICHE.md (DT-011, DT-012, note Fase 5).
- Test effettuati: nessuno. Commit Git: nessuno.

---

## 2026-09-28 - FASE 1 (avvio): ruoli e .gitignore

- Sviluppatore: Studente A (Max).
- Attività svolte: assegnati i ruoli A/B (DT-013); creato il file .gitignore.
- File creati: .gitignore
- File modificati: DECISIONI_TECNICHE.md
- Test effettuati: nessuno. Commit Git: nessuno (repository non ancora creato).
- Da fare: installare/configurare Git su A, creare il repository GitHub, primo commit.

---

## 2026-09-28 - FASE 1: primo commit e push

- Sviluppatore: Studente A (Max).
- Obiettivo: creare il repository Git locale e inviarlo a GitHub.
- Attività svolte: `git init -b main`, `git add` dei sei file di Fase 0, primo commit, collegamento a `origin` (repository privato `Max-D-Rouge/acqua-valle-d-aosta`), push di `main`.
- Problemi: `git init` ha lasciato un file di blocco (`index.lock`) e un file vuoto nella cartella `.git`, non eliminabili senza permesso. Soluzione: permesso di eliminazione concesso da Max, rimossi i due file. Il repository era pubblico ed è stato reso privato da Max; l'accesso di Claude a GitHub è stato revocato da Max, quindi il push è stato fatto da Max sul proprio Mac.
- Test effettuati: `git log` e `git branch -vv` in locale mostrano `main` allineato a `origin/main` al commit `635f8c4`. Il contenuto sul sito GitHub non è stato verificato da Claude.
- Risultato: `main` su GitHub al commit `635f8c4`. I rami `dev-studente-A` e `dev-studente-B` esistono ancora solo in locale (non ancora inviati a GitHub).
- Commit Git: `635f8c4` (Fase 0: documentazione iniziale del progetto).
- Attività successive: inviare i due rami a GitHub; invitare Studente B in Settings -> Collaborators; Studente B clona il repository; risposta del docente su PWA e Supabase (DT-012).

---

## 2026-09-28 - FASE 0: chiusura e revisione delle decisioni

- Sviluppatore: Studente A (Max). Studente B: non coinvolto in questa sessione.
- Fase: 0 - Analisi (chiusura).
- Obiettivo: ricontrollare tutte le scelte tecnologiche sulla situazione reale del progetto, senza considerare approvato nulla solo perché era stato proposto.

### Cosa abbiamo analizzato
React Native + Expo + TypeScript; MapLibre React Native con development build; MapLibre GL JS; tile pubblici OpenStreetMap; OpenFreeMap e alternative (MapTiler, Stadia Maps, Protomaps); Supabase; PostgreSQL; PostGIS rispetto a colonne latitude/longitude; PWA; GPS nel browser; Git.

### Cosa è stato verificato (fonti ufficiali)
- MapLibre React Native funziona solo su Android e iOS e non con Expo Go.
- Expo SDK 57 (attuale) richiede Xcode 26.4+; Xcode 26.4.1+ richiede macOS Tahoe 26.2; nessun MacBook Air Intel supporta Tahoe (Apple). Quindi il Mac dello Studente A non può compilare per iOS con l'Expo attuale.
- Per installare una build cloud (EAS) su un iPhone serve l'Apple Developer Program (99 USD/anno); con account gratuito solo build locali da Xcode, valide 7 giorni.
- Policy dei tile OSM: best-effort, nessuna garanzia, User-Agent, cache, niente download in blocco.
- OpenFreeMap: gratuito, senza chiave, senza limiti dichiarati, nessuna SLA.
- MapTiler e Stadia Maps: piani gratuiti solo per uso non commerciale, con chiave.
- Supabase Free: 500 MB database, 1 GB storage, 2 progetti, pausa dopo 1 settimana di inattività, nessun backup; password con bcrypt.
- PostGIS su Supabase: schema `extensions`, `geography(POINT)`, lettura dal client tramite funzioni `rpc()`.
- Geolocation API e PWA: solo HTTPS e permesso dell'utente; installazione PWA supportata da Chrome/Edge, Safari (macOS e iOS 16.4+), non da Firefox desktop.
- Elenco completo delle fonti: fondo di `DECISIONI_TECNICHE.md`.

### Informazioni fornite dallo Studente A in questa sessione
- Il requisito "Windows, Linux, macOS, iOS, Android" è ancora valido.
- Il modello esatto del MacBook Air Intel non è noto al momento.
- La documentazione torna alla numerazione originale a 14 documenti.

### Decisioni
- APPROVATE: D01 piattaforme, D04 TypeScript, D07 niente tile OSM pubblici come fonte principale, D14 rami Git, D16 numerazione a 14 documenti, D18 segreti fuori dal repository.
- BLOCCATA: D03 React Native + Expo + MapLibre React Native.
- DA DECIDERE: D02 PWA, D05 React + Vite, D06 MapLibre GL JS, D08 OpenFreeMap, D09 Supabase, D10 PostgreSQL, D11 PostGIS, D12 hosting, D13 stato potabile, D15 dispositivi dello Studente B, D17 numerazione fasi, D19 risposta del docente.
- Le vecchie decisioni "APPROVATA (delegata)" sono state riportate a DA DECIDERE dove dipendono da informazioni mancanti.

### File
- Creati: nessuno.
- Modificati: `README.md`, `docs/01_PROGETTO.md`, `DECISIONI_TECNICHE.md` (riscritto con nuove schede D01-D19 e tabella di corrispondenza con DT-001...DT-013), `DIARIO_SVILUPPO.md`.

### Problemi
- Le istruzioni iniziali di questa sessione proponevano React Native + Expo, in contrasto con il requisito multipiattaforma e con la vecchia DT-008: segnalato e chiarito con lo Studente A.
- L'elenco delle fasi usato finora non corrisponde a quello delle istruzioni del progetto (D17).
- Un `git status` eseguito da Claude ha lasciato di nuovo il file `.git/index.lock` (stesso problema della Fase 1). Soluzione: permesso di eliminazione concesso da Max, file rimosso; verificato che non ci sono altri lock.

### Test effettuati
Nessuno: non esiste codice.

### Risultato
Fase 0 documentata. Non è ancora conclusa formalmente: servono la conferma dello Studente B e la risposta del docente sulle decisioni principali.

### Commit Git
Nessuno. Le modifiche sono sul ramo `dev-studente-A`, non ancora salvate in un commit.

### Cosa abbiamo imparato
- Una scelta tecnologica dipende anche dall'hardware: un Mac Intel limita la versione di Xcode e quindi la versione di Expo.
- Differenza tra dati OSM (licenza ODbL), tile, provider e libreria di mappa.
- "Gratuito" non vuol dire "senza limiti": pausa di Supabase, uso non commerciale di MapTiler e Stadia, nessuna garanzia di OpenFreeMap.

### Attività successive
1. Studente B: confermare computer, sistema operativo, telefono e versione del sistema; confermare o discutere le decisioni.
2. Studente A: verificare modello del Mac, versione macOS e versione iOS dell'iPhone.
3. Chiedere al docente (D19).
4. Decidere D17 (numerazione fasi).
5. Poi: Fase 1 (Requisiti).

---

## 2026-09-28 - FASE 0: analisi di idoneità della PWA (seconda revisione)

- Sviluppatore: Studente A (Max). Studente B: non coinvolto in questa sessione.
- Fase: 0 - Analisi.
- Obiettivo: verificare se una PWA (React + Vite + TypeScript + MapLibre GL JS + Supabase) è davvero adatta a tutte le funzionalità previste, prima di approvarla.

### Perché abbiamo abbandonato React Native + Expo
- Problema tecnico: l'Expo attuale (SDK 56-57) richiede Xcode 26.4 o successivo, che richiede macOS Tahoe; nessun MacBook Air Intel può installare Tahoe. Lo Studente A non può quindi compilare l'app per il proprio iPhone. L'alternativa (compilazione nel cloud) richiede l'Apple Developer Program a 99 USD/anno.
- Inoltre MapLibre React Native funziona solo su Android e iOS: non copre Windows, Linux e macOS (requisito D01).
- Stato: D03 BLOCCATA.

### Perché abbiamo considerato la PWA
- Un solo codice per tutte le piattaforme; si sviluppa con Node.js e un browser su qualsiasi computer; nessun costo; MapLibre GL JS e Supabase documentano ufficialmente l'uso con Vite (verificato dagli studenti e ricontrollato).

### Cosa abbiamo verificato (documentazione ufficiale)
- 22 funzionalità analizzate una per una: nessuna "non adatta"; limitazioni su GPS (solo HTTPS, app aperta), fotocamera (`capture` non uniforme tra browser), installazione su iPhone (solo manuale, niente prompt automatico), dati della PWA installata separati da Safari, test su telefono in sviluppo (serve HTTPS).
- Criteri di installazione: HTTPS, manifest con nome, icone 192/512, `start_url`, `display`; il service worker non compare più tra i criteri Chrome ma serve per la cache.
- Provider mappe: OpenFreeMap (gratuito, senza chiave, ma ToS richiedono 18 anni a chi lo integra), VersaTiles (gratuito, senza chiave, condizioni da verificare), MapTiler (chiave, limiti, uso non commerciale, logo).
- Supabase: RLS, chiavi publishable/secret, limite 50 MB per file nel piano Free.
- PostGIS `ST_DWithin` (metri, indici) confrontato con latitude/longitude.
- Hosting: GitHub Pages gratuito solo per repository pubblici; Cloudflare Pages e Netlify candidati; Vercel Hobby solo uso personale.
- Capacitor 8 richiede Xcode 26.0 (macOS Sequoia 15.6): non risolve il problema del Mac Intel per iOS.
- Elenco completo delle fonti in fondo a `DECISIONI_TECNICHE.md`.

### Vantaggi e limiti della PWA
- Vantaggi: un solo codice, nessuno store, nessun Xcode, costo zero, facile da spiegare.
- Limiti: installazione manuale su iPhone, niente GPS in background, fotocamera tramite browser, HTTPS obbligatorio anche per i test su telefono, dati cancellabili da Safari dopo 7 giorni senza uso (non per le PWA installate usate regolarmente).

### Decisioni
- Invariate APPROVATE: D01, D04, D07, D14, D16, D18.
- BLOCCATA: D03.
- DA DECIDERE: D02 (PWA), D05, D06, D08 (test pratico tra OpenFreeMap, VersaTiles, MapTiler), D09, D10, D11 (proposta cambiata: latitude/longitude nell'MVP, PostGIS rimandato), D12, D13, D15, D17, D19 (domande al docente ampliate), nuove D20 (architettura) e D21 (offline).
- Rispetto alla prima revisione di oggi (non salvata in un commit): aggiunte l'analisi delle 22 funzionalità, il confronto A/B/C, VersaTiles, l'analisi hosting, D20 e D21; cambiata la proposta di D11.

### File
- Creati: nessuno.
- Modificati: `DECISIONI_TECNICHE.md`, `docs/01_PROGETTO.md`, `README.md`, `DIARIO_SVILUPPO.md`.

### Problemi
- OpenFreeMap richiede che chi integra il servizio abbia almeno 18 anni: da chiarire con il docente.
- Nessun test pratico ancora possibile (non c'è codice e la Fase 0 non lo prevede).

### Test effettuati
Nessuno.

### Risultato
La PWA risulta tecnicamente adeguata sulla carta. Non è approvata: mancano prove pratiche su iPhone e sul telefono dello Studente B, la conferma dello Studente B e la risposta del docente.

### Commit Git
Nessuno. Modifiche sul ramo `dev-studente-A`, non salvate in un commit.

### Cosa abbiamo imparato
- Differenza tra sito responsive, PWA installabile e app nativa.
- L'hardware può escludere una tecnologia (Mac Intel → Xcode → Expo).
- Anche i servizi "gratuiti" hanno condizioni: età minima, uso non commerciale, limiti mensili, pause.
- Una tecnologia più avanzata (PostGIS) non è automaticamente la scelta giusta: dipende dalla dimensione del problema.

### Attività successive
1. Studente B: dispositivi e conferma delle decisioni.
2. Studente A: modello del Mac, versione macOS, versione iOS.
3. Domande al docente (D19).
4. Decidere D17; poi Fase 1 (Requisiti).

---

## 2026-09-28 - FASE 1: Requisiti

- Sviluppatore: Studente A (Max). Studente B: non coinvolto in questa sessione.
- Fase: 1 - Requisiti (avviata ufficialmente dallo Studente A, che ha dichiarato completata la Fase 0).
- Obiettivo: trasformare l'idea in requisiti precisi e verificabili, separati dalle decisioni tecnologiche.

### Attività svolte
- Definiti obiettivo, limiti ("cosa l'app non fa") e 5 tipi di punto d'acqua proposti.
- Definiti i permessi di visitatore, utente autenticato e amministratore (amministratore proposto fuori dall'MVP).
- Valutato criticamente l'MVP: confermate le 9 voci; aggiunti solo elementi necessari (avviso potabilità, attribuzione, pagina Informazioni, permessi lato server); proposto MVP in due tappe (sola lettura, poi scrittura).
- Modello concettuale del punto d'acqua (campi, tipi, obbligatorietà, chi modifica); analisi di 3 alternative per il campo "acqua potabile".
- Requisiti su GPS (posizione mai salvata né inviata), privacy (con obblighi giuridici da verificare), foto (1 per punto, dopo l'MVP), verifiche e segnalazioni, ricerca e filtri, offline (A/B/C), sicurezza (SEC-001...012).
- RF-001...RF-073, RNF-001...RNF-018, criteri di accettazione CA-01...CA-17, tabella MVP/futuro, decisioni aperte RQ-01...RQ-09, 8 domande per il docente.

### File
- Creati: nessuno.
- Modificati: `docs/01_PROGETTO.md` (riscritto con i requisiti), `DECISIONI_TECNICHE.md` (D13, D17 → APPROVATA, D19, D21), `README.md`, `DIARIO_SVILUPPO.md`.

### Decisioni
- D17 (numerazione fasi) APPROVATA: la Fase 1 è "Requisiti".
- Nessuna tecnologia approvata: i requisiti descrivono cosa fa il sistema, non come.

### Problemi
- La proposta distingue verifica e segnalazione diversamente dall'esempio iniziale ("non funziona" diventa una verifica negativa): da confermare (RQ-02).
- Alcuni valori numerici (15 s, 50 m, 1 MB, 20 m, 5 s) sono proposte da confermare con prove reali (RQ-09).
- Obblighi di privacy e regole della scuola non analizzati: domande al docente.

### Test effettuati
Nessuno (non esiste codice).

### Risultato
Documento dei requisiti completo, in attesa di conferma degli studenti e delle risposte del docente.

### Commit Git
Nessuno. Modifiche sul ramo `dev-studente-A`, non salvate in un commit.

### Cosa abbiamo imparato
- Differenza tra requisito funzionale, non funzionale e decisione tecnica.
- Un requisito è utile solo se è verificabile: per questo ogni funzione importante ha un criterio di accettazione.
- Un MVP piccolo riduce il rischio di non avere nulla di funzionante.

### Attività successive
1. Studente B: leggere e confermare i requisiti; indicare i propri dispositivi.
2. Decidere RQ-01...RQ-09.
3. Inviare le domande al docente.
4. Dopo conferma: Fase 2 (Tecnologie).

---

## 2026-09-28 - FASE 1: controllo privacy dei requisiti

- Sviluppatore: Studente A (Max). Studente B: non coinvolto.
- Obiettivo: controllare la sezione privacy di `docs/01_PROGETTO.md` (dati trattati, GPS, foto, contenuti, obblighi giuridici, minimizzazione, coerenza con la sicurezza), senza scegliere tecnologie.

### Attività svolte
- Riscritta §7: per ogni dato ora sono indicati motivo, luogo di conservazione, chi vi accede, obbligatorietà, conservazione (quasi sempre "non definita, da verificare") e cosa succede se l'utente non lo fornisce.
- Account: distinti email, password, nome visualizzato, dati di sessione; dichiarato che non si chiedono altri dati del profilo; la password è descritta come non leggibile da nessuno, sviluppatori e amministratori compresi.
- GPS (§6): aggiunta una spiegazione in linguaggio semplice dei due usi (orientarsi / creare un punto) e del messaggio di conferma; nuovo requisito RF-038 (conferma esplicita prima del salvataggio).
- Foto: resa esplicita la pubblicità delle foto, la rimozione dei metadati sul dispositivo e l'assenza di riconoscimento automatico.
- Contenuti: punti pubblici, regole dell'app (proposta), moderazione rimandata.
- Obblighi giuridici: elenco di 6 questioni aperte (§7.7), dichiarate NON risolte; domanda 5 al docente ampliata.
- Minimizzazione (§7.8): segnalati come discutibili il nome visualizzato e autore/ora esatta delle verifiche (RQ-11, RQ-12); aggiunta RQ-10 (sorte dei punti se l'account viene eliminato).
- Sicurezza: aggiunti SEC-013...SEC-016.

### Contraddizioni trovate e corrette
- RNF-012 e CA-04 dicevano che la posizione non viene mai salvata né inviata, in contrasto con la creazione di un punto tramite GPS: precisato "quando è usata per orientarsi", con l'eccezione confermata (RF-038).
- La riga "Chi può vedere" delle segnalazioni non diceva se l'autore del punto vede chi ha segnalato: precisato di no (coerente con SEC-013).
- La sezione privacy citava il recupero password e la conferma email come se fossero sicuri, ma sono P1 e DA DECIDERE: allineato.
- SEC-006 non elencava quali dati sono non pubblici: aggiunto SEC-013 e ampliato CA-08.
- Riferimento a sezione errato (§4.3 → §17): corretto.
- Nuovo rischio emerso: il servizio che fornisce la mappa riceve le richieste della zona visualizzata, quindi indirettamente una posizione approssimativa; documentato in §6 e §7.6.

### File
- Modificati: `docs/01_PROGETTO.md`, `DIARIO_SVILUPPO.md`. Nessun file creato.

### Test effettuati
Nessuno (nessun codice).

### Commit Git
Nessuno. Ramo `dev-studente-A`.

### Cosa abbiamo imparato
- Un dato può essere personale anche indirettamente: "utente X ha verificato la fontana Y alle 10:32" dice dove si trovava quella persona.
- Minimizzare significa anche togliere dati che sembravano innocui, non solo non chiederne di nuovi.

---

## 2026-09-28 - FASE 1: revisione di coerenza interna dei requisiti

- Sviluppatore: Studente A (Max). Studente B: non coinvolto.
- Obiettivo: correggere in `docs/01_PROGETTO.md` solo incoerenze, ambiguità e formulazioni troppo assolute, senza aggiungere funzionalità e senza scegliere tecnologie.

### Cosa è stato controllato
RF-020 (obblighi legali), RF-021 (conferma email), RF-024 (sessione), GPS e privacy, RF-004 (potabilità), RF-010 (permesso GPS), SEC-016, date pubbliche, RNF-016, valori numerici, MVP-1/MVP-2, criteri di accettazione, coerenza generale (DA DECIDERE presentati come decisi, MVP senza requisito, dati pubblici/privati).

### Correzioni effettuate e perché
- Revisione del documento aggiornata a "revisione 3"; nota iniziale: tutti i valori numerici sono provvisori (RQ-09, elenco completato).
- RF-020: dichiarato che accettazione dei termini, consenso e informativa privacy non sono decisi (§7.7, §19); il requisito non li prevede né li esclude. §7.3: le regole sono "consultabili", l'eventuale accettazione formale è aperta.
- RF-021: riscritto come decisione aperta (RQ-03) senza indicare un comportamento; RQ-03 senza proposta vincolante; CA-05 verifica la conferma email solo dopo RQ-03.
- RF-024 / CA-06 / §7.2: sessione valida fino al logout **o alla scadenza**; a sessione terminata l'app richiede il login senza errori.
- GPS: definito "backend"; "l'app non la salva/invia" invece di affermazioni assolute sul dispositivo; aggiunta nota su funzioni proprie di browser e sistema operativo; la posizione per un nuovo punto diventa pubblica solo **dopo** la conferma (§6, §7.4). §3.1 e §7.8 allineati.
- RF-010 e §6: il permesso viene richiesto quando serve e non è già disponibile; tolto "solo la prima volta".
- RF-004 / CA-02 / RF-060 / §5.1 / §10: la distinzione della potabilità non fissa icone, forme o colori e dipende da RQ-01 (D13); mantenuto il principio "non solo colore" (prova in scala di grigi).
- SEC-016 spostato in §20 come regola organizzativa ORG-01 (non eliminato); RNF-011 ora cita SEC-001...SEC-015; colonna "realizzazione" della sicurezza resa neutra (solo riferimenti a decisioni non approvate, nessun nome di prodotto).
- Date: aggiunta RQ-13 (precisione pubblica delle date di creazione, modifica, verifiche) collegata a privacy dell'autore; RQ-12 ristretta alla conservazione interna dell'autore delle verifiche; §5.1, §7.3, §7.8, CA-15 allineati.
- RNF-016 spostato in §20 come vincolo V-01 (stesso significato: nessun costo obbligatorio).
- Valori numerici marcati come proposti in RF-011, RF-013, RF-037, RF-044, RNF-003/004/005/006/008, SEC-012, §6, §8, §9, §10, CA-02/04/05/11/14/15.
- MVP-1/MVP-2: dichiarata DA DECIDERE (RQ-04); finché aperta non cambia i requisiti. Rischio in §21 allineato. Amministratore: proposta collegata a RQ-05.
- Criteri resi verificabili: CA-04 (osservazione di richieste e dati), CA-09 (lista di controllo), CA-11 (tolleranza proposta), CA-13 (non legato a una tecnologia), CA-15/CA-16 (dipendenza da RQ-02), CA-17 (solo se approvata D21), CA-07 (dopo aver ricaricato la mappa).
- Coerenza generale: logout tolto dal profilo P2 (è MVP); nome visualizzato e autore pubblico dopo l'MVP marcati DA DECIDERE (RQ-06, RQ-11) in §3.2, §7.2, §7.3, RF-026; RF-001, RF-070, §4.1, §11, §15, §17 e §21 non presuppongono più una PWA; RF-050 e RF-052 collegati a RQ-02; intestazione di §18 "proposte non approvate".

### Nuove domande aperte
- RQ-13: precisione pubblica delle date.

### File
- Modificati: `docs/01_PROGETTO.md`, `DIARIO_SVILUPPO.md`. Nessun file creato.

### Test / Commit
Nessun test (nessun codice). Nessun commit. Ramo `dev-studente-A`.

---

## 2026-09-28 - FASE 2: Tecnologie (avvio e prima analisi)

- Sviluppatore: Studente A (Max). Studente B: non coinvolto.
- Fase: 2 - Tecnologie (avviata dallo Studente A dopo la revisione della Fase 1).
- Obiettivo: analizzare le alternative tecnologiche rispetto a requisiti e vincoli, **senza scegliere lo stack**.

### Attività svolte
- Riletti `docs/01_PROGETTO.md`, `DIARIO_SVILUPPO.md`, `DECISIONI_TECNICHE.md`.
- Confrontate: tipo di app (web, PWA, React Native + Expo, ibrida con Capacitor); frontend (HTML/CSS/JS, React; Vue/Svelte citati); backend (proprio, Supabase, Firebase); database (relazionale vs documenti; lat/lon vs PostGIS); mappe (dati OSM; MapLibre GL JS, Leaflet, OpenLayers; 6 provider di tile); GPS (browser vs nativo); immagini (Supabase Storage, Firebase Storage, storage proprio); hosting (GitHub Pages, Vercel, Netlify, Cloudflare Pages, Firebase Hosting); requisiti dei computer (Node.js, Docker, Xcode, Android Studio).
- Nuove verifiche su fonti ufficiali: prezzi e limiti Firebase, modifiche a Cloud Storage for Firebase, Termini Firebase, Leaflet, OpenLayers, Docker Desktop su Mac, piattaforme supportate da Node.js, compatibilità macOS Sonoma, Supabase in locale (Docker), fatturazione Supabase, GitHub Education, Cloudflare Pages e Netlify con GitHub.
- Creato `docs/15_TECNOLOGIE.md` con vincoli, alternative, matrice A/B/C/D, costi e condizioni, problemi, elenco DV, fonti.

### Risultati principali (FATTI)
- Cloud Storage for Firebase richiede il piano Blaze con carta di credito.
- Nei Termini Firebase c'è una frase sull'uso "per trade, business, craft, or profession": compatibilità con un progetto scolastico da verificare.
- Node.js: binari macOS da 13.5; i MacBook Air Intel 2018-2020 supportano Sonoma 14; i modelli precedenti no.
- Supabase in locale richiede Docker o equivalente; non serve se si usa il servizio online.
- Leaflet 2.0 è in versione alpha.

### Decisioni
- Nessuna tecnologia approvata.
- D04 (TypeScript) riaperta: da APPROVATA a DA DECIDERE, su indicazione dello Studente A.
- D05, D06, D09, D10 riformulate come elenco di candidati.
- Nuove D22 (storage immagini) e D23 (ambiente di sviluppo locale), DA DECIDERE.

### File
- Creati: `docs/15_TECNOLOGIE.md`.
- Modificati: `DECISIONI_TECNICHE.md`, `DIARIO_SVILUPPO.md`, `README.md` (stato attuale).

### Problemi / da verificare
Vedi `docs/15_TECNOLOGIE.md` §11 e §12 (dispositivi di A e B, telefono Android, chi può creare gli account, condizioni di Firebase/MapTiler/VersaTiles, deploy da repository privati, test HTTPS sul telefono).

### Test / Commit
Nessun test (nessun codice). Nessun commit. Ramo `dev-studente-A`.

### Cosa abbiamo imparato
- "Gratuito" può richiedere comunque una carta di credito (Firebase Blaze).
- La scelta dello strumento di sviluppo (Vite) è separata da quella del framework (React o nessuno).
- Il requisito "punti vicini calcolati sul dispositivo" riduce l'utilità di PostGIS lato server.

---

## 2026-09-29 - FASE 2: verifica dell'ambiente di sviluppo dello Studente A

- Sviluppatore: Studente A (Max). Studente B: non coinvolto.
- Obiettivo: raccogliere dati reali sul computer prima delle decisioni tecniche.
- Attività: preparata una checklist di comandi di sola lettura (nessuna installazione); lo Studente A li ha eseguiti sul proprio Mac e ha riportato i risultati.

### Risultati (riferiti dallo Studente A)
MacBookAir8,2; Intel Core i5 dual-core 1,6 GHz; 8 GB RAM; macOS 14.8.5 (23J423); disco dati 113 GB con 3,9 GB liberi (97%); amministratore: sì; Git 2.39.5 (Apple); Node.js v26.0.0; npm 11.12.1; Docker 29.8.0.

### Controlli su fonti ufficiali
- Apple: MacBookAir8,2 corrisponde al modello 2019 (lo Studente A aveva indicato 2018): anno da ricontrollare, nessun effetto sulle scelte.
- Node.js: v26 è in fase "Current", non LTS; per la produzione la documentazione indica le versioni LTS (22, 24).

### Problemi
- **Spazio su disco: 3,9 GB liberi.** Lo Studente A riferisce che un'installazione con Homebrew è già fallita per mancanza di spazio (evento non registrato in precedenza nel diario). Obiettivo: liberare almeno 10–15 GB prima di installare dipendenze.
- Docker Desktop è pesante su 8 GB / 2 core e occupa disco; non necessario con backend online.
- Node.js installato non è una versione LTS: versione da concordare con lo Studente B (D23).

### Esiti per il progetto
- Confermato il blocco delle soluzioni che richiedono Xcode recente (macOS massimo: Sonoma 14).
- Per lo sviluppo web non serve installare altro sul Mac di A (Git, Node.js, npm presenti).
- TEST ANDROID: NON DISPONIBILE; TEST LINUX: NON DISPONIBILE (informazioni attuali).

### File
- Modificati: `docs/15_TECNOLOGIE.md` (§1.2, nuova §1.3, §8, §12, fonti), `DECISIONI_TECNICHE.md` (D23), `DIARIO_SVILUPPO.md`.

### Commit
Nessuno. Ramo `dev-studente-A`.

### Ancora da raccogliere
Dati dell'iPhone di A; tutti i dati dello Studente B.

---

## 2026-09-30 - FASE 2: resoconto per lo Studente B e preparazione del commit

- Sviluppatore: Studente A (Max). Studente B: non coinvolto.
- Obiettivo: dare allo Studente B (e alla sua chat Claude) un riepilogo dello stato del progetto; preparare il salvataggio su GitHub del lavoro non ancora in un commit.
- Attività svolte: riletti `DIARIO_SVILUPPO.md`, `DECISIONI_TECNICHE.md`, `README.md`, `git status`; scritto il resoconto.
- File creati: `RESOCONTO_PER_STUDENTE_B.md`.
- File modificati: `DIARIO_SVILUPPO.md`.
- Problema: su GitHub c'è solo `main` al commit `635f8c4`; il lavoro di Fase 0 (revisione), Fase 1 e Fase 2 non è in un commit; i rami `dev-studente-A` e `dev-studente-B` esistono solo in locale.
- Soluzione proposta: commit sul ramo `dev-studente-A`, push dei due rami, invito dello Studente B come collaboratore. Comandi eseguiti da Max sul proprio Mac (Claude non può raggiungere GitHub da qui).
- Test effettuati: nessuno (nessun codice).
- Attività successive: verificare su GitHub che i due rami siano presenti; Studente B segue i passi del resoconto.

---

## 2026-09-30 - FASE 2: ricevuto il resoconto dello Studente B

- Sviluppatore: Studente A (Max). Fonte: `RESOCONTO_PER_STUDENTE_A.md`, scritto dalla chat dello Studente B (Mayo) e incollato da Max. Dati non verificati da questa chat.
- Dati di B: GitHub `invinco`, già collaboratore del repository; Windows 11 Pro (build 26200, 64 bit), 15,5 GB RAM, 49 GB liberi; Git 2.54.0, Node.js v24.21.0, npm 11.19.0; iPhone 15 Pro Max.
- Stato di B: nessun file scritto, nulla installato, repository non ancora clonato; in attesa del push di A per leggere e confermare requisiti e decisioni.
- Correzione: il resoconto di B dice che Node 24 non è LTS e che le LTS sono 22 e 20. Secondo la nostra verifica del 2026-09-29 (`docs/15_TECNOLOGIE.md` §1.3) le LTS sono 22 e 24, quindi la v24 di B è LTS; non è LTS la v26 di A.
- Conseguenza: entrambi i telefoni sono iPhone; TEST ANDROID e TEST LINUX restano NON DISPONIBILI (da valutare emulatore Android e macchina virtuale Linux nella fase Test).
- Problema: un `git status` eseguito da Claude ha lasciato di nuovo `.git/index.lock`. Soluzione: permesso di eliminazione concesso da Max, file rimosso. Regola per il futuro: Claude non esegue più comandi Git sul Mac di A, li esegue Max.
- File modificati: `DECISIONI_TECNICHE.md` (D15), `docs/15_TECNOLOGIE.md` (§1.2, §8, §12), `DIARIO_SVILUPPO.md`.
- Test / commit: nessuno.

---

## 2026-09-30 / 2026-10-02 - FASE 2: allineamento dell'ambiente Node.js (D23)

- Sviluppatore: Studente A (Max). Studente B: non coinvolto (aveva già Node 24.21.0).
- Obiettivo: usare la stessa versione principale di Node.js sui due computer, senza usare Homebrew per Node.
- Verifica iniziale (output del Terminale di A): Node v26.0.0, npm 11.12.1, Mac Intel `x86_64`, macOS 14.8.5, shell zsh; Node 26 installato con **Homebrew** (`/usr/local/bin/node` -> `../Cellar/node/26.0.0/bin/node`); nessun version manager; 2,6 GB liberi.
- Alternative valutate: tenere Node 26; Node 24 con Homebrew (escluso); pacchetto ufficiale nodejs.org; nvm. Scelto **nvm** (vedi D23).

### Attività svolte
1. Disinstallato Docker Desktop con lo script ufficiale (`/Applications/Docker.app/Contents/MacOS/uninstall`): spazio libero da 2,6 GB a 13 GB.
2. Creato `~/.zshrc` (non esisteva) e installato nvm con lo script ufficiale: versione **0.40.3**.
3. `nvm install 24`: scaricato `node-v24.21.0-darwin-x64.tar.xz` da nodejs.org, checksum verificato; nvm ha creato da solo `default -> 24`.
4. Rimosso Node 26 di Homebrew (riferito dallo Studente A il 2026-10-02, output non visto da Claude).

### Problemi e soluzioni
- Dopo l'installazione `nvm` non veniva trovato: la finestra del Terminale aveva letto `~/.zshrc` quando era ancora vuoto. Soluzione: `source ~/.zshrc`, poi verifica in un Terminale riaperto.
- Lo script di nvm ha segnalato un modulo globale (`@openai/codex`) installato nel Node di Homebrew: non serve al progetto, lo Studente A ha deciso che può essere perso.

### Test effettuati (output visto)
In un Terminale nuovo: `node -v` = v24.21.0; `npm -v` = 11.19.0; `which node` = `~/.nvm/versions/node/v24.21.0/bin/node`; `nvm current` = v24.21.0; `nvm alias default` = `default -> 24 (-> v24.21.0)`.

### Risultato
A e B usano Node 24.21.0 e npm 11.19.0. D23 APPROVATA.

### File
- Modificati: `DECISIONI_TECNICHE.md` (D23), `docs/15_TECNOLOGIE.md` (§1.2, §1.3, §8, §12, fonti), `README.md`, `DIARIO_SVILUPPO.md`. Nessun file del progetto creato; le modifiche al computer (nvm, `~/.zshrc`) sono fuori dal repository.

### Commit
Nessuno (da fare a cura di Max).

### Cosa abbiamo imparato
- Differenza tra versione LTS e "Current".
- Un version manager installa più versioni di Node e sceglie quale usare tramite il PATH.
- `~/.zshrc` viene letto solo all'apertura del Terminale.

### Da fare
- Ripulire il residuo `~/.docker/bin` dal PATH.
- Push del ramo `dev-studente-B` (non ancora su GitHub).
- Valutare un file `.nvmrc` nel repository.

---

## 2026-10-05 - FASE 2: pitch dell'idea e nuova direzione tecnica

- Sviluppatore: Studente A (Max), con Claude. Studente B (Mayo): non coinvolto, da informare (`RESOCONTO_PER_STUDENTE_B.md`).
- Obiettivo: preparare il pitch dell'idea per il corso (7 slide, 8 minuti, consegna su Google Classroom) e aggiornare i documenti con le decisioni emerse.

### Attività svolte
1. Creata la presentazione `presentazioni/AcquaVDA_Pitch.pptx` dai documenti del progetto (7 slide con note del relatore e divisione tra i due studenti).
2. Max l'ha caricata su Google Slides ("AcquaVDA_Pitch", condivisa con l'account della scuola) e ha scritto note tra parentesi nelle slide; Claude le ha applicate direttamente su Google Slides.
3. Aggiunto il logo (goccia con montagna) disegnato con le forme di Slides.
4. Ricerca su documentazione ufficiale: Flutter (piattaforme, Mac Intel), Xcode, account Apple gratuito, emulatore Android, policy dei tile OSM, flutter_map.

### Decisioni e indicazioni dello Studente A
- App vera per **iPhone e Android**, **web app** per i PC (D01). Durante la giornata era stata considerata anche l'ipotesi "Windows, Linux, iOS come app", superata.
- Tecnologia: **Flutter** (D24, DA DECIDERE fino alla prova pratica). Scartate PWA come soluzione unica (D02) e Tauri 2.
- Test Android con l'**emulatore di Android Studio**, consigliato dal docente (D25).
- Ordine dell'MVP: mappa e GPS → punti dal database → registrazione e login → aggiunta punto (D26).
- Funzioni: **verifica con tasto Sì/No** (stato cambia dopo 3 risposte uguali, RQ-14); **mappa offline** dopo l'MVP (D21).
- GPS: non salvato, tranne quando si aggiunge un punto (già nei requisiti, §6).

### Problemi emersi
- Il Mac di A (Intel, macOS 14) arriva solo a Xcode 16.2; Flutter sta abbandonando i Mac Intel; senza account Apple a pagamento l'app iPhone va reinstallata ogni 7 giorni.
- L'emulatore Android richiede 16 GB di RAM: il Mac di A (8 GB) non basta, il PC di B è vicino ai requisiti.
- Claude ha eseguito sul Mac di A comandi Git **di sola lettura** (`git status`, `git log`, `git branch`), contro la regola del 2026-09-30; nessun `index.lock` rimasto (controllato). La regola resta: i comandi Git li esegue Max.

### File
- Creati: `presentazioni/AcquaVDA_Pitch.pptx`.
- Modificati: `DECISIONI_TECNICHE.md` (D01-D06, D12, D15, D20, D21; nuove D24, D25, D26; fonti), `docs/01_PROGETTO.md` (revisione 4), `docs/15_TECNOLOGIE.md` (§15), `README.md`, `CHANGELOG.md`, `RESOCONTO_PER_STUDENTE_B.md` (riscritto), `DIARIO_SVILUPPO.md`.

### Test / commit
- Test: nessuno (non esiste codice). Presentazione controllata esportandola in PDF.
- Commit: nessuno (da fare a cura di Max).

### Cosa abbiamo imparato
- Differenza tra app nativa, web app e PWA.
- Perché un'app iPhone richiede un Mac con Xcode e cosa permette un account Apple gratuito.
- Cos'è un emulatore e quali risorse richiede.
- Perché i server dei tile OSM non si possono usare liberamente, soprattutto per l'offline.

### Attività successive
1. Commit e push (Max), poi Mayo legge il resoconto e conferma o contesta le decisioni.
2. Prova pratica: Flutter sul Mac di A (`flutter doctor`, app di prova su iPhone); Flutter + Android Studio sul PC di B (emulatore e web).
3. Aggiornare le domande al docente (§19) e consegnare il pitch.

---

## 2026-10-05 (sera) - FASE 2: risposta dello Studente B al resoconto

- Sviluppatori: Studente B (Mayo) ha letto il resoconto e risposto tramite Max; modifiche fatte dalla chat di A.
- Punti di Mayo: non conferma ancora Flutter; D01 va confermata insieme e chiesta al docente; dubbio sul tempo per imparare Dart e sull'efficacia del piano B; chiede di sospendere la modifica di Node 26; "anche offline" nella slide 3 è fuorviante; comando Git del resoconto sbagliato; controllerà i concorrenti della slide 4 e disco/RAM per l'emulatore.
- Modifiche: D01 riportata a DA DECIDERE; D24 con proposta di prova a tempo fino a fine novembre e ritorno alla PWA se fallisce; nota in D23 (Node 26 già rimosso il 02/10, nulla da sospendere); resoconto corretto (punto 5: `git fetch origin` + `git merge origin/dev-studente-A`; nuova sezione 10); slide 3 e 4 su Google Slides: offline indicato come pianificato.
- Errore riconosciuto: il comando `git pull` nel resoconto non avrebbe portato i commit di `dev-studente-A` (segnalato da Mayo).
- Test / commit: nessuno.



---

## 2026-10-07 - Prototipo web: gruppi di punti e icone disegnate (stile ispirato a HydrantMap)

- Sviluppatore: Studente A (Max), con la chat Cowork (non la chat di Code che ha creato il prototipo).
- Fase: lavoro sul prototipo web (piano B della D24), fuori dall'ordine delle fasi; nessuna modifica all'app vera.
- Obiettivo: prendere spunto visivo da HydrantMap (hydrantmap.org); da lontano raggruppare i punti in cerchi con il numero, grandi in base a quanti punti contengono; al posto dei pin uguali, icone disegnate per tipo (fontana, fontanella, sorgente, punto in una struttura).

### Attività svolte
1. Logo: proposte in `design/loghi/` (varie versioni); scelto lo stile "mappa" (`design/loghi/stile_mappa/`), usato come icona del prototipo.
2. `app.js`: sorgente "punti" con `cluster: true` (raggio 55 px, fino allo zoom 13); livelli `gruppi-alone`, `gruppi`, `gruppi-num`; clic su un gruppo = zoom finché si divide.
3. `app.js`: icone disegnate con canvas per ogni tipo (30 immagini: 5 tipi x 3 potabilità x funzionante/non funzionante). Bordo colorato + simbolo 💧/🚫/❓ per la potabilità (RF-004: non solo colore), ✖ rosso se non funzionante.
4. `style.css`, `index.html`, `manifest.webmanifest`: colore principale blu scuro #18395a, pulsanti quadrati arrotondati.
5. `sw.js`: cache portata a `acquavda-v8` per far caricare i file nuovi.

### Problemi e soluzioni
- I numeri dei gruppi scritti come testo della mappa usano i font scaricati dal server di OpenFreeMap. Nel test, con i font non raggiungibili, i riquadri della mappa con un gruppo non venivano caricati e **i gruppi sparivano**. Soluzione: il numero è un'immagine disegnata dall'app (evento `styleimagemissing`), quindi funziona anche offline.

### Test
- `node test.mjs`: tutti i test passati.
- Prova nel browser (Chromium automatico) con la mappa di base sostituita da uno sfondo neutro, perché OpenFreeMap non era raggiungibile dall'ambiente di prova: gruppi con numeri visibili, cerchi più grandi con più punti, clic su un gruppo che zooma (8.6 → 9.3) e lo divide, icone corrette.
- Da fare: prova sul Mac con la mappa vera, in 2D e in 3D.

### File
- Modificati: `prototipo-web/app.js`, `style.css`, `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg` (sostituito dal logo nuovo).
- Creati: `design/loghi/...`, `NOTA_PER_CHAT_CODE.md`.

### Cosa abbiamo imparato
- Cos'è il **clustering**: raggruppare i punti vicini quando la mappa è lontana, per non coprirla di icone.
- Un'icona sulla mappa è un'immagine registrata con `map.addImage` e scelta per ogni punto con `icon-image`.

### Attività successive
1. Max prova il prototipo (Cmd+Shift+R per aggiornare il service worker).
2. Mostrare le modifiche a Mayo e decidere se tenerle (D27).
3. Commit (a cura di Max).


---

## 2026-10-12 - FASE 2: audit del repository e correzioni documentali

- Sviluppatore: Studente A (Max), con la chat Cowork (Claude).
- Fase: 2 (Tecnologie), lavoro di coordinamento; nessuna fase avviata o chiusa.
- Obiettivo: ricostruire lo stato reale del lavoro locale, confrontarlo con la versione pubblicata (commit `bb9b849`) e correggere nei documenti le informazioni obsolete o contraddittorie, senza cambiare decisioni e senza pubblicare nulla.

### Attività svolte
1. Audit in sola lettura di branch, commit, file modificati e nuovi, documenti, prototipo e test (comandi Git di sola lettura eseguiti da Claude su autorizzazione di Max; nessun file `.lock` lasciato).
2. Backup completo del progetto in `~/Desktop/ProgettoFontane_backup_2026-10-12` (fuori dal repository; 124 file, 4,1 MB; confronto con `diff -rq` senza differenze).
3. Correzioni documentali: stato dei rami (`origin/dev-studente-A` e `origin/dev-studente-B` puntano entrambi a `bb9b849`, verificato il 12/10/2026 su indicazione di Max), precisazione di chi ha approvato ogni decisione, aggiunta di D27 alla tabella riassuntiva, nuova sezione delle differenze rispetto alla versione pubblicata, stato del prototipo (esiste solo in locale), PWA e Flutter indicate come non ancora scelte definitive condivise, percorso personale rimosso da `CLAUDE.md`.
4. Nessuna decisione tecnica è stata cambiata; il codice del prototipo e i file al suo interno non sono stati toccati.

### Problemi e contraddizioni ancora aperte
- Visibilità del repository: il diario del 28/09 dice che Max lo ha reso privato; l'incarico del 12/10 e un resoconto di revisione lo indicano pubblico. Da confermare su GitHub (Claude non ha potuto aprirlo).
- Una versione precedente di `RESOCONTO_PER_STUDENTE_B.md` (12/10) affermava che `dev-studente-B` non risultava su GitHub: era sbagliato, basato su una copia locale non aggiornata. Corretto.
- La voce di diario del 28/09 elenca D04 tra le decisioni APPROVATE, mentre la tabella la dà DA DECIDERE: lo stato valido è DA DECIDERE. La voce storica non è stata riscritta.
- Le voci storiche del diario (28/09 e 30/09) citano ancora il repository come privato, Node 26, Docker e 3,9 GB liberi: sono la storia di quei giorni.
- Nessuna conferma scritta di Mayo o del docente è registrata per D01, D23, D24, D25, D26, D27 e per i requisiti.
- `CLAUDE.md` indica `dev-studente-A` come ramo di lavoro: vale per Max, non per Mayo (da decidere).

### Test effettuati
- Riferiti da Max (12/10, sul suo Mac): `node prototipo-web/test.mjs` superato; `git diff --check` senza output.
- Eseguiti da Claude (12/10, nel proprio ambiente, Node 22 e non Node 24): `node prototipo-web/test.mjs` superato. I test non provano il funzionamento della mappa nel browser.

### File
- Modificati: `README.md`, `CHANGELOG.md`, `DECISIONI_TECNICHE.md`, `docs/01_PROGETTO.md`, `docs/15_TECNOLOGIE.md`, `RESOCONTO_PER_STUDENTE_B.md`, `CLAUDE.md` (solo il percorso personale), `DIARIO_SVILUPPO.md`.
- Creato fuori dal repository: la cartella di backup indicata sopra.

### Cosa abbiamo imparato
- "APPROVATA" nei nostri documenti vuol dire approvata da A: una decisione è condivisa solo con la conferma scritta di B (e, dove serve, del docente).

### Attività successive
1. Max decide cosa includere nel commit e quali file di lavoro escludere (password di prova, `.claude/`, `design/`, `presentazioni/`, nota temporanea, immagini di test).
2. Max esegue commit e push (non fatti in questa sessione).
3. Mayo aggiorna il proprio ramo e risponde alle domande del resoconto.

---

## 2026-10-23 - FASE 5: creato il progetto Expo e prima mappa sul telefono

- Sviluppatore: Studente A (Max), con la chat Cowork (Claude).
- Fase: 5 (Creazione progetto), avviata in modo anticipato su richiesta di Max: le Fasi 2-4 non sono state chiuse con conferma di Mayo e del docente.
- Obiettivo: iniziare subito l'app con React Native + Expo e vedere una mappa con punti di prova su un telefono vero.

### Indicazioni di Max (non ancora confermate da altri)
- Flutter viene abbandonato; l'app si fa con React Native + Expo. **Mayo non ha confermato e il docente non è stato consultato**: nel repository non esiste nessuna approvazione. D24 (Flutter) e D03 (Expo, BLOCCATA) in `DECISIONI_TECNICHE.md` **non sono ancora stati aggiornati** e quindi contraddicono questa voce.
- Il blocco di D03 (Xcode 26.4+ non installabile sul Mac Intel di A; build iPhone nel cloud con Apple Developer a 99 $) **non è stato risolto**: è solo aggirato, sviluppando con Expo Go. Questo percorso non permette (da verificare) la mappa offline né una app pubblicabile sull'App Store senza account a pagamento.

### Attività svolte
1. Lettura in sola lettura del repository e dei documenti sulle decisioni.
2. Creato il progetto in `app-mobile/` con `npx create-expo-app@latest app-mobile` (SDK 58, TypeScript, Expo Router, template predefinito). `npm install` ha richiesto circa 28 minuti.
3. Installato `react-native-webview` con `npx expo install react-native-webview` (inclusa in Expo Go, secondo la documentazione SDK 58).
4. Scritta una schermata con la mappa: MapLibre GL JS (4.7.1) con stile OpenFreeMap dentro una WebView, 14 punti di esempio presi dal prototipo web, scheda con i dati del punto toccato.

### Problemi e soluzioni
- Expo Go e la CLI richiedono un account Expo (gratuito): errore "You need to be signed in". Soluzione: account su expo.dev, accesso in Expo Go e `npx expo login` sul Mac.
- `npm install` segnala 19 vulnerabilità "high" nelle dipendenze del template. Non risolte (`npm audit fix --force` non va usato alla cieca). Da riguardare nella fase di sicurezza.

### Test effettuati
- Riferito da Max (23/10): la mappa con i punti si vede e funziona su iPhone con Expo Go.
- NON fatti: Android, Windows (Mayo), `npx tsc --noEmit`, `npx expo lint`, Expo Go senza internet.

### File
- Creati: `app-mobile/` (progetto generato), `app-mobile/src/data/punti.ts`, `app-mobile/src/components/mappa.tsx`.
- Modificati: `app-mobile/src/app/index.tsx` (sostituita la schermata di benvenuto del template).
- Nessun commit né push fatto.

### Cosa abbiamo imparato
- Expo Go permette di provare l'app su iPhone senza Xcode, ma usa solo il codice nativo che include.
- Una WebView permette di riusare MapLibre GL JS del prototipo dentro l'app.

### Attività successive
1. Max avvisa Mayo e gli chiede di confermare Expo; Mayo prova `app-mobile` sul suo PC e sul suo iPhone.
2. Aggiornare `DECISIONI_TECNICHE.md`, `README.md` e `docs/15_TECNOLOGIE.md` (Flutter superato, D03 riaperta).
3. `tsc` e `lint`, poi commit sul ramo `dev-studente-A` solo con autorizzazione di Max.
4. Prossima funzione: posizione GPS, poi punti dal database.

---

## 2026-10-26 - FASE 4: guida Git per lavorare in due su Expo

- Sviluppatore: Studente A (Max), con la chat Cowork (Claude).
- Fase: 4 (Git/GitHub), applicata al progetto Expo di `app-mobile/`.
- Obiettivo: rispondere alla domanda "si può lavorare in due su Expo?" e preparare la procedura per Max (Mac) e Mayo (Windows).

### Attività svolte
1. Lettura in sola lettura del repository: ramo corrente `dev-studente-A`; rami `main`, `dev-studente-A`, `dev-studente-B` presenti in locale e su `origin`; `app-mobile/` e altre cartelle risultano non ancora committate.
2. Scritta la guida `docs/11_GIT.md` (procedura per Max, procedura per Mayo, uso quotidiano, conflitti, segreti, domande d'esame).
3. Creato `app-mobile/.env.example` (solo i nomi delle variabili, senza valori). Verificato con Git che `app-mobile/.env` è ignorato e `app-mobile/.env.example` no.

### File
- Creati: `docs/11_GIT.md`, `app-mobile/.env.example`.
- Modificati: `DIARIO_SVILUPPO.md` (questa voce).
- Nessun commit né push fatto.

### Problemi
- `app-mobile/` esiste solo sul Mac di Max: finché non c'è commit e push Mayo non può provarlo.
- Expo al posto di Flutter non è confermato da Mayo né dal docente (vedi voce del 2026-10-23); D03 e D24 non sono ancora aggiornate.

### Test effettuati
- Nessuna prova dei comandi Git descritti nella guida da parte di Max o Mayo. La tabella "Verifica" in `docs/11_GIT.md` è vuota e va compilata dopo la prova.

### Attività successive
1. Max: commit e push di `app-mobile` seguendo il §5 di `docs/11_GIT.md`, solo quando decide di farlo.
2. Mayo: provare il §6 su Windows e annotare l'esito.
3. Aggiornare D03/D24, `README.md` e `docs/15_TECNOLOGIE.md` dopo la conferma di Mayo.

### Aggiornamento (2026-10-26, 14:40)
- Max ha detto: "useremo Expo e non Flutter". Registrato in D28 come ribadito dallo Studente A; conferma di Mayo e del docente non registrata, quindi D28 resta PROPOSTA.
- Max ha riferito le risposte del docente alle domande di `docs/01_PROGETTO.md` §19 (1 sì, 2 sì, 3 pubblicazione online, 4 repository pubblico, 5 nessuna risposta, 6 sì, 7 scelta nostra, 8 nessuna età minima). Registrate in §19 e D19 come riferite da A; la domanda 5 resta aperta.
- Max sulla domanda 5: foto, account e soprattutto email pubblici; distribuzione da GitHub di web app e file Android, iPhone con la web app, esame mostrato con Xcode. Registrato come D29 (PROPOSTA) con i punti da verificare: mappa in WebView sul web, limiti EAS Free, Xcode non installabile sul Mac Intel (D28), rischio privacy delle email pubbliche.
- Max (14:52) sceglie: nome utente pubblico + pulsante "contatta/segnala" che inoltra il messaggio senza mostrare l'email. Per l'esame sta valutando un hackintosh per Xcode (non verificato, vedi note in D29). Vuole l'app scaricabile da chiunque: registrato in D29 cosa è gratis e cosa no.
- Max (14:53): "io decido tutto, non serve la conferma di Mayo". D28 e D29 passano ad APPROVATA da A; la conferma di B resta non registrata e non richiesta da A. README aggiornato di conseguenza.
- Max (14:56): il pulsante "contatta/segnala" basta per la privacy; registrato in D29. Restano da fare, nelle fasi del database e dell'autenticazione, l'informativa privacy e le regole RLS sulle email.
- Push di `dev-studente-A` verificato su GitHub: `4c44a91`. Mayo, al 14:28, era ancora a `bb9b849`, senza `app-mobile`, `node_modules` né `.env`.

---

## 2026-10-28 - Prima prova di Mayo: `npm install` fallisce

- Sviluppatore: Studente B (Mayo) sul PC Windows; registrato da Studente A (Max) con Claude.
- Fatto da Mayo (riferito): `git fetch` e `git merge origin/dev-studente-A`, quindi ha `app-mobile`; creato `.env` da `.env.example` e aperto il file per scrivere i due valori; ha Expo Go e un account Expo sull'iPhone.
- Problema: `npm install` fallito due volte con `ECONNRESET` e avvisi `EPERM`; `npx expo start` non parte perché `expo` non è installato. Dettagli e analisi in `docs/13_PROBLEMI_E_SOLUZIONI.md` (PS-001).
- Verificato da Claude sul repository: lockfile presente su GitHub, 577 pacchetti dal registro ufficiale npm, nessun `.npmrc`.
- Test: nessuno riuscito; l'app non è stata ancora avviata sul PC di Mayo.
- Prossimo passo: pulizia di `node_modules` e `npm ci` come descritto in PS-001; Mayo riferisce l'esito.


---

## 2026-11-06 - FASE 8: registrazione, login e logout (primo codice)

- Sviluppatore: Studente A (Max), con la chat Cowork (Claude).
- Fase: 8 (Autenticazione). Max ha chiesto di proseguire lo sviluppo senza attendere conferme di Mayo o del docente.
- Obiettivo: permettere registrazione, accesso e uscita con email e password tramite Supabase Auth.

### Stato trovato all'inizio
- Esistono: mappa (MapLibre in WebView), pulsante "Dove sono" (GPS, posizione solo in memoria), punti letti da Supabase. Ramo `dev-studente-A` a `cc3bb7c`.
- `npx tsc --noEmit` (eseguito da Claude in un ambiente Linux con Node 22) segnala 2 errori già presenti prima di questa sessione: `src/components/mappa.tsx` (tipi di `WebView`) e `src/components/app-tabs.web.tsx`. Non sono stati corretti né verificati sul Mac.

### Attività svolte
1. Installato `@react-native-async-storage/async-storage@2.2.0` (versione indicata da Expo SDK 58) per salvare la sessione sul telefono.
2. `src/lib/supabase.ts`: sessione salvata (`persistSession: true`) e rinnovo automatico del token.
3. Nuovo hook `src/hooks/use-sessione.ts` (chi è collegato).
4. Nuova schermata `src/app/profilo.tsx` (accesso / registrazione / email e Esci); sostituisce la demo `explore.tsx` del template, eliminata.
5. Tab "Explore" rinominata "Profilo" in `app-tabs.tsx` e `app-tabs.web.tsx`.

### File
- Creati: `src/hooks/use-sessione.ts`, `src/app/profilo.tsx`.
- Modificati: `src/lib/supabase.ts`, `src/components/app-tabs.tsx`, `src/components/app-tabs.web.tsx`, `package.json`, `package-lock.json`.
- Eliminato: `src/app/explore.tsx`.

### Da sapere
- `package-lock.json` è stato rigenerato con npm 10 su Linux: oltre al nuovo pacchetto sono spariti alcuni campi `"libc"`. Per un lockfile pulito, rieseguire `npm install` sul Mac.
- Supabase: se "Confirm email" è attivo (Authentication > Providers > Email), dopo la registrazione serve cliccare il link ricevuto per email prima di accedere. La scelta è di Max.
- Nome utente pubblico (D29) e tabella profili NON ancora fatti.

### Test
- NESSUN test eseguito su telefono. Da fare: `cd app-mobile && npm install && npx expo start --clear`, registrare un utente, chiudere e riaprire l'app (deve restare collegato), uscire.

### Attività successive
1. Max prova il login su iPhone; poi `docs/07_AUTENTICAZIONE.md` e commit (solo su richiesta di Max).
2. Poi: dettaglio punto migliorato e aggiunta punto (scrittura su `punti` con regole RLS per utenti collegati).

### Aggiornamento (2026-11-06, 12:25) - errore `window is not defined` su `expo start`
- Max ha avviato `npx expo start` sul Mac (Node 24.21.0): crash `ReferenceError: window is not defined` da `SupabaseAuthClient` / AsyncStorage, durante il rendering web sul server (`"output": "server"` in `app.json`).
- Causa: sul server Node non esiste `window` e AsyncStorage lo usa. Correzione: in `src/lib/supabase.ts` un archivio che non fa nulla quando `window` non esiste. Su telefono e nel browser non cambia niente.
- Test dopo la correzione: `tsc` senza nuovi errori (eseguito da Claude); riavvio di `expo start` da rifare da parte di Max.

### Aggiornamento (2026-11-06, 12:35) - prima prova su iPhone
- Riferito da Max con foto: su iPhone (Expo Go) la mappa con i punti da Supabase e il pulsante "Dove sono" si vedono; la tab "Profilo" con il modulo di accesso si vede.
- Problema: con l'iPhone in modo scuro, nel Profilo titolo e testi erano illeggibili (blu scuro su nero). Correzione: sfondo chiaro fisso e colore dei suggerimenti nei campi in `src/app/profilo.tsx` (da riprovare).
- Registrazione, login, permanenza della sessione e logout: ANCORA NON provati.
- Nel browser la mappa non funziona (WebView non supporta il web): limite noto, da affrontare a parte (web app, D29).
- (12:40) Tasti zoom della mappa: in alto a destra erano coperti dall'ingranaggio di Expo Go (menu sviluppatore, solo in sviluppo). Spostati più in basso con una regola CSS in `src/components/mappa.tsx` (`.maplibregl-ctrl-top-right { top: 120px; }`). Da verificare sul telefono.
- (12:37) Annullato lo spostamento dei tasti zoom: Max preferisce lasciarli dov'erano (il pulsante che li copre è solo l'ingranaggio di Expo Go, presente in sviluppo). `mappa.tsx` è tornato com'era.
- (12:52) Test su iPhone riferito da Max: registrazione e login funzionano e l'app ricorda l'accesso dopo la chiusura. Logout non citato: non registrato come verificato. Conferma email Supabase: non chiarito se attiva.
- (12:52) Su richiesta di Max, tasti zoom allineati in altezza al pulsante "Dove sono" (`.maplibregl-ctrl-top-right { top: 50px; }` in `src/components/mappa.tsx`). Da verificare sul telefono; l'ingranaggio di Expo Go (solo sviluppo) può ancora coprirli.

### 2026-11-06 (13:05) - Design: menu a ventaglio
- Su richiesta di Max: i due pulsanti in alto ("Dove sono", "Aggiungi punto") sostituiti da un pallino a forma di goccia in basso a sinistra che apre un ventaglio di azioni (`src/components/menu-ventaglio.tsx`, usato in `src/app/index.tsx`). Visto da Max su iPhone ("stupendo"); lato spostato da destra a sinistra su sua indicazione.
- Colori provvisori (navy, azzurro, ghiaccio) in tre costanti del file: il logo è ancora in modifica e non è stato toccato.
- Aggiunta punto: scritti `form-punto.tsx`, `use-punti.ts` (con `ricarica`) e `database/02_punti_scrittura.sql`. Lo script NON è ancora stato eseguito su Supabase e l'inserimento non è stato provato.
- `tsc` non completato dopo queste ultime modifiche (controllo interrotto).

### 2026-11-06 (13:20) - Aggiunta punto: posizione toccata sulla mappa e campi completi
- Richiesta di Max: il punto si sceglie toccando la mappa (non con il GPS) e il modulo deve avere i campi definiti nei requisiti (`docs/01_PROGETTO.md` §5.1).
- Flusso: menu a ventaglio > Aggiungi > banner "Tocca la mappa" > tocco = coordinate > modulo. Il GPS non serve più per aggiungere un punto; la posizione dell'utente resta solo in memoria ("Dove sono").
- Campi: tipo (obbligatorio, con "altro"), nome, potabile, funzionamento, bottiglia, accesso, carrozzina, stagionalità + nota, descrizione. Foto, verifiche non ancora.
- Nuovo `database/03_campi_punto.sql` (da eseguire su Supabase dopo 02): colonne nuove, tipo "altro", limiti di lunghezza.
- File: `src/components/form-punto.tsx` (riscritto), `mappa.tsx`, `index.tsx`, `data/punti.ts`.
- NON fatto: controllo che il punto sia dentro la Valle d'Aosta (§5.4); mostrare i nuovi campi nella scheda del punto; `tsc` e prova su telefono.

### 2026-11-09 (13:55) - Test su iPhone e documentazione della fase 8
- Sviluppatore: Studente A (Max), con la chat Cowork (Claude).
- Obiettivo: provare le funzioni scritte il 06/11 e aggiornare la documentazione.
- Preparazione: `npm install` sul Mac (nessun errore; 11 vulnerabilità di `npm audit`, non corrette) e `npx expo start --clear`. Metro compila per iOS senza errori. Avviso: Expo 58.0.17 -> ~58.0.23 e altri 14 pacchetti da aggiornare (non fatto).
- Test riferiti da Max, iPhone con Expo Go: mappa e punti da Supabase OK; tema scuro del Profilo risolto; logout OK; aggiunta di un punto OK e punto ritrovato su Supabase.
- NON verificati: salvataggio di tutti i campi del modulo (Max ha controllato che i punti compaiano, non ogni colonna), conferma email Supabase, `tsc` dopo le ultime modifiche, Android, web.
- Nota: il 09/11 Mayo (Windows) ha riferito l'errore "fetch failed ... hostname could not be found" per l'URL Supabase; l'URL del `.env` di Max è identico. Ipotesi (non verificata): progetto Supabase in pausa. Esito non registrato.
- File modificati: `docs/07_AUTENTICAZIONE.md`, `CHANGELOG.md`, `DIARIO_SVILUPPO.md`.
- Attività successive: verificare i campi del punto su Supabase; `tsc`; controllo "dentro la Valle d'Aosta"; mostrare i nuovi campi nella scheda del punto; nome utente pubblico (D29); commit su richiesta di Max.


### 2026-11-09 (13:57) - Controllo della tabella `punti` su Supabase (schermata di Max)
- Righe con `autore` valorizzato (inserite dall'app da un utente collegato): 3. Quella del 09/11 12:51 ("prova") ha salvato descrizione, stato `funzionante`, bottiglia `si`, accesso `strada`, carrozzina `si`, stagionalità `stagionale`. Quella del 06/11 12:14 ha bottiglia `si`, accesso `strada`, carrozzina `no`, stagionalità `tutto_anno`. Quella del 06/11 12:08 ha i valori predefiniti (`non_verificato`, `non_so`), inserita prima del modulo completo.
- `stagionalita_nota` è NULL anche nella riga "stagionale": non si sa se la nota non era stata scritta o non viene salvata. Da verificare.
- Seconda schermata (colonne a sinistra): nelle 3 righe dell'app sono salvati nome, tipo (`fontana`), potabile (`potabile`) e coordinate (lat 45.66-45.76, lon 7.63-7.69, dentro la Valle d'Aosta). `comune` è NULL nelle due righe più recenti (nella terza è `chatillon`, scritto a mano): non si sa se il modulo ha un campo comune.
- La tabella ha 17 righe (14 di esempio con `esempio` = TRUE) e 2 policy RLS.

### 2026-11-09 (14:10) - Scheda del punto con i nuovi campi
- Su richiesta di Max ("continuiamo a tutto gas"). Controllato nel codice: `stagionalita_nota` viene salvata (NULL solo se il campo è vuoto), quindi il NULL visto su Supabase è coerente con una nota non scritta; non provato con una nota compilata.
- La scheda del punto ora elenca i campi conosciuti (funziona, bottiglia, accesso, carrozzina, stagionalità + nota); i valori "non so" non compaiono.
- File modificati: `src/data/punti.ts` (nuovi campi opzionali), `src/hooks/use-punti.ts` (colonne lette), `src/app/index.tsx` (funzione `dettagli` e righe nella scheda).
- Test: `npx tsc --noEmit` solo i 2 errori già noti (`app-tabs.web.tsx`, `mappa.tsx`), nessuno nuovo. NON provato sul telefono.
- Attività successive: Max prova la scheda su iPhone; poi controllo "dentro la Valle d'Aosta", nome utente pubblico (D29), commit su richiesta di Max.

### 2026-11-09 (14:25) - Avviso sulla potabilità (RQ-01)
- Su richiesta di Max, dopo la divisione dei compiti con Mayo. La scheda del punto ora usa etichette prudenti ("Indicata come potabile", "Indicata come NON potabile", "Potabilità non verificata") e un avviso fisso: "Informazione inserita dagli utenti: non garantisce che l'acqua sia sicura. In caso di dubbio non bere."
- File modificato: `app-mobile/src/app/index.tsx`.
- Test: `npx tsc --noEmit` solo i 2 errori già noti; NON provato sul telefono.
- Non fatto: il campo "fonte" (rimandato, RQ-01).

### 2026-11-09 (14:45) - Segnalazioni sui punti, parte 1 ("alla Waze")
- Richiesta di Max: avvisi tipo Waze. Scelta di Max: sia segnalazioni sui punti sia avvisi liberi sulla mappa; fatta solo la parte 1 (segnalazioni sui punti), la parte 2 (avvisi liberi con scadenza) NON è ancora fatta.
- Creati: `database/04_segnalazioni.sql` (tabella `segnalazioni`, regole RLS, trigger che cambia `stato`/`potabile` del punto con 3 voti uguali), `app-mobile/src/components/segnala-punto.tsx`. Modificato: `src/app/index.tsx`. Decisione D30 in `DECISIONI_TECNICHE.md`.
- Test: `npx tsc --noEmit` solo i 2 errori già noti. Lo script SQL NON è stato eseguito su Supabase e l'app NON è stata provata.
- Da fare da Max: eseguire `04_segnalazioni.sql` su Supabase; provare con 3 account diversi che lo stato cambia.

### 2026-11-09 (15:05) - Nuova scheda del punto con colori e "Maggiori informazioni"
- Richiesta di Max: più colori, niente informazioni subito visibili, un pulsante per le maggiori informazioni.
- Nuovo `app-mobile/src/components/scheda-punto.tsx`: scheda compatta (nome, comune · tipo, etichetta di potabilità colorata come i pallini della mappa, bordo sinistro colorato) e pulsante "Maggiori informazioni" che apre dettagli a chip colorati, descrizione, segnalazioni (`SegnalaPunto`) e avviso fisso. `src/app/index.tsx` ora usa il componente (tolti da lì etichette, dettagli e stili della scheda).
- L'avviso "Informazione inserita dagli utenti..." è ora nascosto finché non si apre il pulsante; resta visibile subito solo l'etichetta prudente "Indicata come potabile". Scelta da confermare con Max.
- Test: `npx tsc --noEmit` solo i 2 errori già noti; NON provato sul telefono.

### 2026-11-09 (14:40) - Segnalazione unica con più risposte e voti degli altri
- Richiesta di Max: scegliere più risposte insieme, inviare una sola segnalazione e vedere se gli utenti sono d'accordo.
- `segnala-punto.tsx` riscritto: 6 domande (scorre, potabile, bottiglia, accesso, carrozzina, stagionalità), risposte selezionabili (si tolgono toccando di nuovo), un solo pulsante "Invia segnalazione (n)" che manda tutte le risposte in una richiesta. Sotto ogni domanda: conteggio dei voti e "tutti d'accordo" / "pareri diversi". I voti già dati dall'utente compaiono preselezionati.
- Nuovo `database/05_segnalazioni_estese.sql` (da eseguire DOPO 04): 6 campi votabili e regola dei 3 voti uguali per ciascuno. Limite: un voto già dato si può cambiare ma non ritirare.
- `scheda-punto.tsx`: area dei dettagli più alta (340).
- Test: `npx tsc --noEmit` solo i 2 errori già noti; script SQL NON eseguito e app NON provata sul telefono.

### 2026-11-09 (14:41) - Esito della prova delle segnalazioni
- Riferito da Max: le segnalazioni (scheda con più risposte e invio unico) "funzionano" sul telefono, dopo l'esecuzione degli script SQL 04 e 05.
- NON verificato: il cambio automatico del dato con 3 voti uguali da 3 account diversi, i conteggi "tutti d'accordo / pareri diversi" con più utenti.
- Non ancora committato né caricato su GitHub: file nuovi `scheda-punto.tsx`, `segnala-punto.tsx`, `database/04` e `05`, D30.

### 2026-11-09 (15:00) - Raggruppamento per comune, frazione e nome
- Richiesta di Max: ritrovare segnalazioni e modifiche per comune > frazione > nome, non per id.
- Nuovo `database/06_raggruppamento_per_luogo.sql` (da eseguire DOPO 04 e 05): colonna `frazione` in `punti`; tabella `modifiche_punto` (registro dei cambi automatici con 3 voti, con valore vecchio e nuovo); viste `segnalazioni_per_luogo` e `modifiche_per_luogo` ordinate per comune, frazione, nome.
- App: il modulo "Aggiungi punto" ha i campi facoltativi Comune e Frazione; la scheda mostra "frazione, comune · tipo". File: `form-punto.tsx`, `scheda-punto.tsx`, `data/punti.ts`, `hooks/use-punti.ts`.
- I 3 punti già inseriti da Max non hanno comune né frazione: compaiono come "(senza comune)" finché non si compilano su Supabase.
- Test: `npx tsc --noEmit` solo i 2 errori già noti; script SQL NON eseguito, app NON provata.

### 2026-11-09 (15:15) - Comune e frazione automatici
- Richiesta di Max: leggere comune e frazione in automatico quando si aggiunge un punto, con correzione a mano possibile.
- Nuovo `app-mobile/src/lib/luogo.ts` (Nominatim, timeout 6 s, cache, User-Agent identificativo); `form-punto.tsx` compila i due campi appena si sceglie il punto, senza sovrascrivere ciò che l'utente ha già scritto. Decisione D31. Regole di Nominatim lette dalla pagina ufficiale.
- Non verificato: la richiesta non ha potuto essere provata dal mio ambiente (servizio non raggiungibile); come Nominatim chiama comune e frazione nelle zone della Valle d'Aosta è un'ipotesi, da vedere sul telefono.
- Test: `npx tsc --noEmit` solo i 2 errori già noti.

### 2026-11-09 (14:49) - Esito della prova di comune e frazione automatici
- Riferito da Max: la compilazione automatica di comune e frazione "funziona" sul telefono. Non registrati i luoghi provati né se i nomi erano corretti (frazione inclusa).
- Non ancora committato né caricato su GitHub: scheda del punto, segnalazioni, comune e frazione automatici, script SQL 04, 05 e 06, D30 e D31.

### 2026-11-09 (15:30) - Nome utente pubblico e profili (D29)
- Commit `ec9457d` fatto (Fase 14); push da fare da Max dal Terminale.
- Su scelta di Max (punto 2 della lista): nome utente pubblico separato dall'email.
- Nuovo `database/07_profili.sql`: tabella `profili` (id = utente, `nome_utente` 3-20 caratteri tra lettere, numeri e `_`, unico senza distinguere maiuscole), regole RLS: tutti leggono, ognuno crea e modifica solo il proprio.
- App: `src/hooks/use-profilo.ts` (nuovo); `src/app/profilo.tsx` chiede il nome al primo accesso e permette di cambiarlo, mostra l'email solo all'interessato; `scheda-punto.tsx` mostra "Aggiunto da <nome>" tra le maggiori informazioni; `use-punti.ts` e `data/punti.ts` leggono `autore`.
- Scelta fatta da Claude, da confermare: il profilo si crea dopo l'accesso (non nel modulo di registrazione), così funziona anche con la conferma email e gli utenti già registrati; "Aggiunto da" compare solo se l'autore ha un nome utente.
- NON fatto: pulsante "contatta/segnala" che inoltra senza mostrare l'email; cosa succede ai punti se l'utente elimina l'account (RQ-10, domanda al professore: oggi `punti.autore` impedirebbe di eliminare l'utente).
- Test: `npx tsc --noEmit` solo i 2 errori già noti; script SQL NON eseguito, app NON provata.

### 2026-11-09 (15:05) - Account eliminato, punti senza autore e segnalazione utenti con email
- Esito: Max ha provato il profilo con nome utente ("funziona", script 07 eseguito). Richieste di Max: se l'utente elimina l'account i punti restano, senza il nome di chi li ha messi e/o con un avviso giallo/arancione "da controllare"; quando un utente viene segnalato arriva una mail a Max e a Mayo.
- Scelta di Claude, da confermare con Max: i punti restano, il nome dell'autore sparisce (`punti.autore` diventa vuoto) E compare l'avviso arancione "Da controllare: l'autore non c'è più" (solo per punti non di esempio senza autore).
- Nuovo `database/08_account_e_segnalazioni_utenti.sql` (da eseguire DOPO 07): `punti.autore` con `on delete set null`; funzione `elimina_mio_account()`; tabella `segnalazioni_utenti` (nessuna regola di lettura per l'app: si leggono dal pannello Supabase; una segnalazione per coppia segnalante/segnalato); trigger che chiama un servizio per le email.
- Email: nuovo `servizi/avviso-email.gs` (Google Apps Script gratuito, invia con l'account Gmail di Max). Gli indirizzi dei destinatari e la chiave NON sono nel repository: si impostano nelle proprietà dello script; l'indirizzo del servizio sta nel Vault di Supabase. Senza questa configurazione le segnalazioni si salvano ma nessuna mail parte. Serve l'email di Mayo.
- App: `segnala-utente.tsx` (nuovo, link "Segnala questo utente" nella scheda), `scheda-punto.tsx` (badge arancione e avviso), `profilo.tsx` ("Elimina account" con conferma), `use-punti.ts` e `data/punti.ts` (campo `esempio`).
- Test: `npx tsc --noEmit` solo i 2 errori già noti; script SQL, servizio email e app NON provati.
- Mayo (commit `c8017d2` su `dev-studente-B`): pagina Informazioni; ha chiesto se 04, 05, 06 sono già eseguiti su Supabase (sì, da Max, riferito) e propone di chiedere RQ-10 al professore (ora deciso da Max: punti conservati).

### 2026-11-09 (15:26) - Unione con il lavoro di Mayo
- Max ha fatto `git fetch` e `git merge origin/dev-studente-B` (pagina Informazioni di Mayo, commit `c8017d2`) e riferisce che "funziona" sul telefono. Eseguito da Max, non verificato da Claude.
- Ancora NON committati né su GitHub: profili (`07_profili.sql`), eliminazione account e segnalazione utenti (`08_...sql`), `servizi/avviso-email.gs`, `segnala-utente.tsx`, `use-profilo.ts`, modifiche a `profilo.tsx`, `scheda-punto.tsx`, `use-punti.ts`, `data/punti.ts`.
- Da fare da Max: eseguire `08_account_e_segnalazioni_utenti.sql`, configurare il servizio email (passi in `servizi/avviso-email.gs`), poi provare segnalazione utente, eliminazione account e punti "da controllare".

### 2026-11-09 (16:10) - Email di avviso non funzionante e proposta di blocco utenti
- Provata la configurazione del servizio email (Apps Script + Vault + `pg_net`): Supabase chiama lo script (2 esecuzioni di `doPost` completate), ma la mail non arriva. Max ha deciso di rimandare. Registrato come PS-002 in `docs/13_PROBLEMI_E_SOLUZIONI.md` (APERTO); non risolto.
- Richiesta di Max: controlli sulle informazioni e, dopo 2-3 segnalazioni confermate di dati errati, blocco dell'utente e del dispositivo. Analisi di fattibilità scritta come proposta D32 in `DECISIONI_TECNICHE.md` (NON approvata, NON implementata): blocco dell'account fattibile; blocco del dispositivo non affidabile a costo zero e con problemi di privacy (da verificare nella documentazione ufficiale).
- Ancora NON committati: profili, eliminazione account, segnalazione utenti, script `07` e `08`, `servizi/avviso-email.gs`, PS-002, D32.

### 2026-11-09 (16:20) - Controllo "dentro la Valle d'Aosta"
- Max: "andiamo avanti con altro". Scelto da Claude il controllo già previsto nei requisiti (§5.4), la parte più semplice di D32.
- Nuovo `app-mobile/src/lib/confini.ts` (rettangolo lat 45.46-45.99, lon 6.80-7.95) usato in `src/app/index.tsx`: se il tocco sulla mappa è fuori regione, non si apre il modulo e compare un messaggio. Nuovo `database/09_confini_valle_d_aosta.sql`: lo stesso rettangolo come vincolo su `punti`, valido anche fuori dall'app.
- Limite: è un rettangolo, non il confine vero: vicino ai bordi qualche punto fuori regione può passare (confine esatto con PostGIS, più avanti).
- Test: `npx tsc --noEmit` solo i 2 errori già noti; script SQL NON eseguito, app NON provata.

### 2026-11-09 (16:40) - Avvisi sulla mappa e pulsante "Portami qui"
- Richiesta iniziale di Max (avvisi "alla Waze", poi "Entrambi"); Max non ha indicato tipi e durata, scelti da Claude, da confermare o cambiare: tipi sentiero chiuso, fontana in manutenzione, acqua torbida, pericolo, altro; durata 48 ore uguale per tutti (massimo 3 giorni imposto dal database); solo dentro la Valle d'Aosta.
- Nuovo `database/10_avvisi.sql` (da eseguire DOPO 09): tabella `avvisi`, tutti vedono solo quelli non scaduti, crea chi è collegato, ognuno rimuove i propri.
- App: `data/avvisi.ts`, `hooks/use-avvisi.ts`, `components/form-avviso.tsx`, `components/scheda-avviso.tsx` (nuovi); `mappa.tsx` (quadratini arancioni con "!"), `app/index.tsx` (nuova azione "Avviso" nel menu a ventaglio, banner, schede). Lo scatto per i punti non cambia.
- Aggiunto in `scheda-punto.tsx` il pulsante "Portami qui": apre Apple Maps (iPhone) o Google Maps (altrove) con le indicazioni a piedi verso il punto; la nostra app non legge né salva la posizione. È la versione rapida del navigatore; il navigatore dentro l'app (e verso i sentieri) resta da fare.
- Non fatto: avvisi non segnalabili come falsi, nessun limite di avvisi per utente al giorno.
- Test: `npx tsc --noEmit` solo i 2 errori già noti; script SQL NON eseguito, app NON provata.

### 2026-11-09 (16:50) - Navigatore e sentieri
- Osservazione di Max: le app di navigazione comuni non hanno tutti i sentieri presenti nei dati OSM. Registrata come proposta D33 (nessuna implementazione, nessun test).

### 2026-11-09 (17:10) - Percorso a piedi con OpenRouteService (prototipo)
- Max ha scelto l'opzione 3 (percorso dentro l'app con dati OSM). Ricerca sui servizi di routing: vedi aggiornamento D33; molti limiti NON verificati.
- Nuovi: `src/lib/percorso.ts` (chiamata a OpenRouteService, profilo `foot-hiking`), `src/components/scheda-percorso.tsx` (distanza, tempo, indicazioni). Modificati: `mappa.tsx` (disegna la linea blu), `scheda-punto.tsx` (pulsante "Percorso sentieri"), `index.tsx` (chiede la posizione solo al tocco), `.env.example` (`EXPO_PUBLIC_ORS_API_KEY`).
- Per provarlo serve una chiave gratuita di OpenRouteService nel file `app-mobile/.env`; senza chiave l'app lo dice e non succede altro.
- Test: `npx tsc --noEmit` solo i 2 errori già noti; chiamata al servizio e disegno sulla mappa NON provati.
- Da fare: testo sulla privacy nella pagina Informazioni (Mayo) e in `docs/08_GPS.md`.

### 2026-11-10 (12:05-13:14) - Navigazione, modalità di viaggio, statale, strumento mappa (Studente A, con Claude)
- Obiettivo: far funzionare il percorso come un navigatore, scegliere come arrivare, evitare la statale a piedi.
- Nuovi: `lib/geo.ts`, `hooks/use-navigazione.ts`, `components/scheda-navigazione.tsx`, `strumenti/mappa_sentieri.py`. Modificati: `lib/percorso.ts` (modalità piedi/auto, riconoscimento statale, ricalcolo con zone da evitare, messaggi `[percorso]`), `components/scheda-percorso.tsx`, `scheda-punto.tsx` (pulsanti A piedi / In auto (il pulsante Mezzi, tolto il 2026-11-16, vedi D35)), `mappa.tsx`, `app/index.tsx`.
- Test: `npx tsc --noEmit` solo i 2 errori già noti. Sul telefono Max ha visto il percorso e la schermata di navigazione; la navigazione camminando, il ricalcolo, la modalità auto NON sono provati.
- Problema: il percorso passa ancora sulla statale (PS-003, aperto). Lo strumento `mappa_sentieri.py` (Max lo ha eseguito dal Terminale) ha scaricato i dati OSM della zona Aosta-Verrès; Claude ha calcolato che senza statale servono circa 42,1 km.
- Imparato: la distanza più breve non è quella sicura per un pedone; un servizio di routing dipende dai dati OSM e li possiamo controllare e correggere.
- Da fare: leggere i messaggi `[percorso]`, decidere tra limite di distanza e avviso (D33), eventuale linea 110.

### 2026-11-11 (08:10) - Satellite e ventaglio (Studente A, con Claude)
- Aggiunto il pulsante "Satellite" nel ventaglio (foto Sentinel-2 cloudless di EOX, D34) e ingrandito il raggio del ventaglio da 100 a 160 con angoli uniformi da 90° a 0°, perché le etichette si sovrapponevano. Modificati: `mappa.tsx`, `menu-ventaglio.tsx`, `app/index.tsx`.
- Test: NON ancora provato sul telefono; `tsc` da rieseguire dopo la riconnessione del Mac.

### 2026-11-12 (10:40-19:30) - Foto dei punti, satellite, 3D, luoghi toccabili (Studente A, con Claude)
- Nuovi: `database/11_foto_punti.sql`, `database/12_accesso_entrambi.sql`, `lib/foto.ts`, `hooks/use-foto.ts`, `components/foto-punto.tsx`, `components/pulsanti-mappa.tsx`, `components/scheda-luogo.tsx`, `lib/info-luogo.ts`, `lib/mappe-esterne.ts`. Modificati: `form-punto.tsx` (foto obbligatoria, scatto solo vicino al punto, "strada e sentiero"), `scheda-punto.tsx`, `segnala-punto.tsx`, `mappa.tsx` (satellite AGEA+Sentinel, rilievo 3D, tocco sui luoghi), `menu-ventaglio.tsx` (raggio 160), `app/index.tsx`, `app.json` (permessi foto), `package.json` (expo-image-picker, expo-image-manipulator).
- Provato da Max sul telefono: le foto ("funziona perfettamente") e il satellite (visibile, ma sfocato con Sentinel). NON provati: satellite AGEA, rilievo 3D, tocco sui luoghi e "Più informazioni", obbligo di foto nel modulo "Aggiungi", opzione "strada e sentiero", SQL 12.
- `npx tsc --noEmit`: solo i 2 errori già noti (WebView).
- Problema: il satellite Sentinel era sfocato (10 m per pixel): aggiunte le ortofoto AGEA (D34). Il commit di tutto il lavoro è ancora in sospeso.

## 2026-11-12 (19:25) - Studente A (Max) - Alleggerimento satellite/3D
- Obiettivo: la mappa laggava e dava problemi cambiando satellite/3D mentre caricava.
- Dal Terminale: errori 400 di AGEA 2022/2023 agli zoom 9-10 (ortofoto non disponibili a zoom bassi); funzionano il tocco sui luoghi (la mappa fornisce solo name, class, subclass, rank: nessun orario/telefono) e il satellite.
- Modificato: `app-mobile/src/components/mappa.tsx`: livelli satellite creati una volta e poi mostrati/nascosti (prima rimossi e ricreati a ogni tocco); richieste in attesa di 'idle' unite in una sola; sorgenti AGEA con minzoom 12.
- Test: `tsc` ok (solo i 2 errori noti). Prova sul telefono: DA FARE (Max).
- Limite noto: i tre anni AGEA sovrapposti restano pesanti a zoom alto; se il lag resta, ridurre a un solo anno.

## 2026-11-12 (19:45-20:10) - Studente A (Max) - Privacy e segnalazione foto
- Obiettivo: testo sulla privacy e possibilità di segnalare una foto.
- Creati: `database/13_segnalazioni_foto.sql` (tabella `segnalazioni_foto`, una segnalazione per utente e foto, non si può segnalare la propria; nessuna lettura dall'app), `docs/08_GPS.md`.
- Modificati: `app-mobile/src/app/informazioni.tsx` (sezioni su percorsi, luoghi, foto, mappa, crediti nuovi), `app-mobile/src/components/foto-punto.tsx` (nel visualizzatore: "Segnala questa foto" con 3 motivi; non appare sulle proprie foto né senza accesso).
- Test: `tsc` ok (solo i 2 errori noti). Prova sul telefono: DA FARE. SQL 13: DA ESEGUIRE su Supabase prima di provare.
- Limiti: le segnalazioni si leggono solo dal pannello Supabase (Table Editor); nessuna email. Le foto segnalate non vengono nascoste né rimosse automaticamente.
- Commit: DA FARE (dopo la prova).


---

## 2026-11-12 - Scelta del logo

- Sviluppatore: Studente A (Max), con la chat Cowork.
- Obiettivo: scegliere il logo dell'app e usare una foto vera di una fontana.
- Attività: cartella `design/loghi` ripulita (eliminate le vecchie proposte); scelta del logo "segnaposto sulla mappa" con dentro una foto reale della fontana a tronco del Gran Paradiso (Wikimedia Commons, Tiia Monto, CC BY-SA 4.0), ritagliata in modo che l'estremità del tronco tocchi il bordo del cerchio; icona del prototipo web sostituita (`prototipo-web/icon.svg`, cache del service worker `acquavda-v9`).
- File: `design/loghi/icona_segnaposto_foto.svg` e `_1024.png`, `design/loghi/CREDITI.md`, foto originale; resta anche `icona_segnaposto.svg` (versione disegnata, più leggibile a dimensioni molto piccole).
- Note: la foto è CC BY-SA 4.0, quindi il logo va accompagnato dal credito all'autore (vedi `CREDITI.md`). Scelta da confermare con lo Studente B.
- Test: anteprima delle icone a 360, 120, 60 e 40 px; da 60 px in su la fontana si riconosce.
- Commit: nessuno (a cura di Max).

## 2026-11-16 (13:49) - Studente A (Max) - Nuovi segnaposto dei punti
- Obiettivo: usare le immagini fornite da Max (5 tipi x 3 stati) al posto dei pallini colorati.
- Fatto: ritagliate le 15 icone dalla tavola, sfondo reso trasparente con contorno bianco, ridotte a 74x92 px e a 96 colori (circa 34 KB in tutto); incorporate come testo base64 in `app-mobile/src/data/icone-punti.ts` (la mappa è una pagina web in una WebView e non legge le immagini dell'app).
- Modificato: `app-mobile/src/components/mappa.tsx` (segnaposto 37x46 px, punta in basso sulle coordinate; se tipo o stato non hanno icona resta il pallino).
- Test: `tsc` ok (solo i 2 errori noti). Prova sul telefono: DA FARE (Max).
- Nota: le immagini le ha fornite Max; l'origine e la licenza non sono state verificate da me.

## 2026-11-16 (14:01) - Studente A (Max) - Raggruppamento dei punti
- Obiettivo: unire i punti vicini in un solo cerchio col numero, più grande se i punti sono tanti, in base allo zoom.
- Modificato: `app-mobile/src/components/mappa.tsx`: sorgente GeoJSON `punti` con `cluster: true` (raggio 50 px, raggruppa fino a zoom 16); i segnaposto (icone e cerchi) restano elementi HTML aggiornati a fine movimento e al caricamento dei dati; diametro cerchio = 34 + radice(n) x 7 px, massimo 72; il tocco su un cerchio zooma per aprirlo.
- Test: `tsc` ok (solo i 2 errori noti), sintassi della pagina web controllata con `node --check`. Prova sul telefono: DA FARE (Max). Non so ancora come si comporta con molti punti reali.
- Limiti noti: i cerchi non cambiano colore in base allo stato dei punti contenuti; durante lo zoom con le dita i segnaposto si aggiornano solo a fine movimento.

## 2026-11-16 (14:25) - Studente B (Mayo, riferito da Max) - Prima prova dopo il merge
- Mayo ha unito `8fc91a1` (fast-forward, nessun conflitto), `npm install` ok, app aperta con Expo Go su iPhone.
- Provato e funzionante (riferito da Mayo, non verificato da me): nuove icone dei punti, raggruppamento in cerchi con numero e zoom al tocco, pulsanti satellite e 3D.
- NON provato: segnalazione foto (a Mayo mancava `13_segnalazioni_foto.sql`; Max l'ha eseguito il 2026-11-16 14:23) e navigazione (a Mayo manca `EXPO_PUBLIC_ORS_API_KEY` nel `.env`).
- Prossimo: Mayo passa all'emulatore Android; poi prova di segnalazione foto e navigazione.

## 2026-11-16 (14:30) - Studente A (Max) - Esito della prova
- Max riferisce che icone, raggruppamento e il resto "funzionano tutto" sul suo telefono (dettaglio per singola funzione, segnalazione foto compresa, non specificato).
- SQL 13 eseguito da Max (14:23). Mayo: icone, raggruppamento, satellite e 3D ok su iPhone; mancano navigazione (chiave ORS) e segnalazione foto; Android da provare.

## 2026-11-16 (14:35-15:00) - Studente A (Max) - Decisioni su statale e blocchi
- Decisioni di Max: D36 (statale/marciapiedi, poi scartata), D37 (blocco utenti). Vedi DECISIONI_TECNICHE.md.
- Creati: `database/14_ban_e_valutazione_segnalazioni.sql`, `app-mobile/src/hooks/use-blocco.ts`.
- Modificati: `servizi/avviso-email.gs` (registro + 3 tipi di avviso), `app/index.tsx`, `components/foto-punto.tsx`, `segnala-punto.tsx`, `segnala-utente.tsx` (messaggio all'utente bloccato), `docs/13_PROBLEMI_E_SOLUZIONI.md`.
- Test: `tsc` ok (solo i 2 errori noti). SQL 14 NON eseguito, app NON provata, email NON provata.
- Da fare: marciapiedi (D36), controllo confine vero (Mayo + SQL 15).

## 2026-11-16 (15:30) - Studente A (Max) - Strumento per misurare i marciapiedi (D36, passo 1)
- Creato `strumenti/marciapiedi_statali.py`: scarica da Overpass le strade trunk/primary della Valle d'Aosta e i percorsi `footway=sidewalk`, classifica ogni tratto (con marciapiede / separato / senza / non indicato), scrive un riassunto, un SVG colorato e un JSON.
- Test: la logica di classificazione è stata provata con DATI FINTI (4 casi, risultati giusti). NON provato con Overpass (dal mio ambiente non si raggiunge): lo esegue Max dal Mac. Output nel `.gitignore`.
- Prossimo: leggere il riassunto per decidere se i dati bastano per implementare D36.

## 2026-11-16 (14:51) - Studente A (Max) - SQL 10 e 14 eseguiti
- Al primo tentativo il 14 si era fermato con "relation public.avvisi does not exist": il file `10_avvisi.sql` non era mai stato eseguito sul database di Max (quindi gli avvisi sulla mappa non erano mai stati provati). Il 09 risultava eseguito (vincolo `punti_dentro_valle_daosta` presente).
- Max riferisce che, dopo aver eseguito il 10 e poi il 14, "non ha dato errore". Controllo dell'esistenza degli oggetti creati e prova dei conteggi: DA FARE.

## 2026-11-16 (14:56) - Studente A (Max) - Prova delle regole di blocco
- Verificato che il SQL 14 ha creato 2 tabelle (blocchi, avvisi), 2 colonne (stato, valutata_il) e 4 trigger.
- Eseguito `database/prove/14_prova_blocchi.sql` (utenti finti, tutto annullato): 9 controlli su 9 con esito OK (1a, 1b, 2, 3a, 3b, 3c, 4, 5a, 5b).
- NON provati: messaggio all'utente bloccato nell'app, arrivo delle email (servizio Apps Script da ridistribuire con nuova versione), avvisi sul telefono.

## 2026-11-16 (15:20) - Studente A (Max) - Confine vero: SQL 15
- Obiettivo: rispondere a Mayo, che ha preparato il confine ISTAT 2026 (279 punti) nell'app (ramo dev-studente-B, commit becefc5).
- File creati: `database/15_confine_vero_postgis.sql`, `database/prove/15_prova_confine.sql`. Modificato: `DECISIONI_TECNICHE.md` (D38).
- Test: i risultati attesi della prova sono stati calcolati in Python (14 località); il SQL NON è ancora stato eseguito su Supabase.
- Da fare: Max esegue 15 e poi la prova; si fa il merge del ramo di Mayo.

## 2026-11-16 (15:40) - Studente A (Max) - Statale a piedi: avviso e alternativa (D36)
- Dall'analisi OpenStreetMap il 91% dei tratti non indica il marciapiede: la regola "solo dove c'è il marciapiede" non è realizzabile.
- Decisione di Max: avviso con metri di statale, avviso forte sui tratti lunghi, percorso alternativo sempre proposto, e in più rilievi nostri dei marciapiedi su OSM.
- Modificati: `lib/percorso.ts`, `components/scheda-percorso.tsx`, `app/index.tsx`. Test: tsc senza errori nuovi; NON provato sul telefono.
- DA CONTROLLARE (Max, 2026-11-16): SQL 15 del confine con la sua prova (D38). D36 è stata provata sul telefono alle 15:45, vedi sotto.

## 2026-11-16 (15:55) - Studente A (Max) - Colori raccolti in `Palette` (D39)
- Creato `Palette` in `constants/theme.ts`; sostituiti 162 colori scritti a mano in 15 file di `app/` e `components/`.
- Test: tsc senza errori nuovi; aspetto provato sul telefono da Max alle 15:45 (funziona).

## 2026-11-16 (15:45) - Studente A (Max) - Prova sul telefono: statale e colori
- Max ha provato sul telefono l'avviso sulla statale con il percorso alternativo (D36) e i colori della `Palette` (D39): funzionano, senza problemi segnalati.
- Non è stato dettagliato quali percorsi sono stati provati né se l'avviso forte e il pulsante dell'alternativa sono comparsi in tutti i casi.
- Ancora da controllare: SQL 15 del confine e la sua prova (D38), merge del ramo di Mayo.

## 2026-11-16 (15:48) - Studente A (Max) - SQL 15 eseguito
- Max ha eseguito `database/15_confine_vero_postgis.sql` su Supabase: "Success. No rows returned". Quindi nessun punto o avviso esistente era fuori dal confine vero e i vincoli sono stati sostituiti.
- La prova `database/prove/15_prova_confine.sql` NON è ancora stata eseguita con successo (prima era stata lanciata a funzione non ancora creata, vedi PS-004).
- 15:50 - Max ha rieseguito per errore la prova dei blocchi (`prove/14_prova_blocchi.sql`) dopo il file 15: 9 controlli su 9 superati, compreso 5b (un utente non bloccato crea un avviso con il nuovo controllo del confine). La prova del confine (`prove/15_prova_confine.sql`) resta da eseguire.

## 2026-11-16 (15:52) - Studente A (Max) - Prova del confine superata (D38)
- Max ha eseguito `database/prove/15_prova_confine.sql` su Supabase: punti sbagliati 0 su 14 (6 dentro, 7 fuori, più Cervinia dentro). PostGIS e il calcolo indipendente in Python concordano.
- Limite: le 14 località sono lontane dal confine, tranne Cervinia; la precisione vicino al bordo (circa 100 m per la semplificazione) non è stata misurata. Non è stata provata dall'app l'aggiunta di un punto vicino al confine.
- Fase confine (D38) per il database: eseguita e provata. Resta il merge del ramo di Mayo con la parte dell'app.

## 2026-11-16 (15:58) - Studente A (Max) - Commit, merge con Mayo e push
- Commit 987880f (30 file) su `dev-studente-A`; merge di `origin/dev-studente-B` senza conflitti (merge f10cda4: `mappa.tsx`, `lib/confini.ts`, `data/confine-vda.ts`, una riga in `informazioni.tsx`); push riuscito (8fc91a1..f10cda4).
- Type-check dopo il merge (eseguito da Claude): nessun errore nuovo, restano i 2 già noti (`app-tabs.web.tsx`, `mappa.tsx` per i tipi di WebView).
- NON ancora provato sul telefono dopo il merge: linea tratteggiata del confine e, in generale, che la mappa funzioni come prima.
- Fuori dal commit di proposito: `.claude/`, `CLAUDE.md`, `Claude outputs/`, `.tsc-out.txt`, `presentazioni/`, `strumenti/__pycache__/`.
- 15:56 - Max ha provato l'app dopo il merge: la linea del confine è visibile sulla mappa. Altri controlli (punti, gruppi, satellite) non dettagliati.

## 2026-11-16 (16:20) - Studente A (Max) - Documenti di studio mancanti
- Creati: `docs/02_ARCHITETTURA.md`, `03_DATABASE.md`, `04_FRONTEND.md`, `05_BACKEND.md`, `06_MAPPA_OSM.md`, `09_GESTIONE_PUNTI.md`, `10_GESTIONE_IMMAGINI.md`, `12_TEST.md`, `14_PREPARAZIONE_ESAME.md` (bozza). Ora la struttura di `docs/` prevista dalle istruzioni è completa (esiste anche `15_TECNOLOGIE.md`).
- Scritti leggendo i file SQL, i hook e le librerie dell'app; la tabella dei test in `12_TEST.md` riporta solo le prove davvero fatte.
- Trovate incoerenze, segnate nei documenti: D08 (provider tessere) ancora "da decidere" ma il codice usa OpenFreeMap; i punti non si possono modificare né cancellare dall'app (nessuna regola nel database).
- Non ancora riletti da Max e Mayo: sono da studiare e correggere.

## 2026-11-16 (16:25) - Studente A (Max) - Rilettura dei documenti e età minima (D40)
- Rilettura dei 9 documenti nuovi contro i file: tutti i percorsi citati esistono; confermati 50 m, 5 foto per punto, 10 foto al giorno e scadenza avvisi. Il resto è basato sulla lettura dei file SQL e del codice, non su prove nuove.
- Decisione di Max: nessuna età minima perché i minorenni non possono fare nulla di rischioso. Registrata come D40, con i limiti: restano foto, testi liberi e nome utente pubblico; la soglia d'età per il consenso privacy NON è verificata; il requisito dei 18 anni di OpenFreeMap riguarda gli sviluppatori e resta aperto.

## 2026-11-25 (10:30) - Studente A (Max) - Età autodichiarata e direzione per l'IA sulle foto
- Decisioni di Max: casella "almeno 14 anni" alla registrazione (D40 aggiornata); IA sulle foto in due passi, prima persone con modello pronto, poi fontana con modello allenato da noi (D41).
- Modificati: `app/profilo.tsx`, `app/informazioni.tsx`, `DECISIONI_TECNICHE.md`, `docs/09`, `docs/14`. Test: tsc senza errori nuovi; NON provato sul telefono.
- Non fatto: nessun codice per l'IA; da verificare tecnologia e licenze prima.
- 10:45 - Verifica tecnologia per il passo 1 dell'IA (D41): cercato su npm e nelle documentazioni; candidato face detection ML Kit (MIT), richiede una versione dell'app costruita a parte; compatibilità con Expo SDK 58 NON verificata. Nessun codice scritto.


## 2026-12-16 (10:50) - Studente A (Max) - Sentieri ufficiali della Regione in GeoJSON
- Obiettivo: rendere usabili dall'app i dati di `dati-sentieri/sentieri.zip` (Rete Sentieri VDA, licenza CC BY 4.0).
- Creati da Claude: `strumenti/sentieri_geojson.py` e `dati-sentieri/sentieri.geojson` (1.099 sentieri, 2,9 MB, circa 0,6 MB compresso). Lo zip non è stato modificato.
- Problema: lo shapefile usa coordinate ED50 / UTM 32N, non latitudine e longitudine. Soluzione: usare il KMZ, già in WGS84, e prendere i dati descrittivi dal `.dbf`.
- Test (eseguiti da Claude): conversione del KMZ confrontata con un calcolo indipendente, differenza massima sotto 5 cm; scostamento massimo dopo la semplificazione 5,4 m, misurato su 100 sentieri.
- Limiti: i nomi `minuti_andata` e `minuti_ritorno` sono dedotti dai dati, non da una documentazione della Regione; i tempi di `TDB_S1` e `25_S9` non sono affidabili, perché il sentiero è diviso in più pezzi e ognuno riporta il tempo totale.
- NON fatto: nessuna modifica all'app; il file non è ancora stato provato sulla mappa. Nessun commit.
- Da fare: decidere con Mayo se mostrare i sentieri nell'app (collegato a D33) e, in quel caso, inserire l'attribuzione alla Regione e il link alla licenza.

## 2026-12-16 (11:05) - Studente A (Max) - Pulsante "Sentieri" sulla mappa (D42)
- Richiesta di Max: un livello sentieri da accendere e spegnere, oltre al satellite.
- Creato: `app-mobile/src/data/sentieri-vda.json` (0,5 MB). Modificati: `mappa.tsx`, `pulsanti-mappa.tsx`, `index.tsx`, `informazioni.tsx` (avviso e crediti), `strumenti/sentieri_geojson.py`.
- Test (eseguiti da Claude): pagina della mappa aperta in un browser con sfondo finto e sentieri veri; accensione, spegnimento, satellite prima e dopo i sentieri, percorso sopra i sentieri; coordinate uguali al GeoJSON. Type-check: nessun errore nuovo, restano i 2 già noti.
- Problema trovato e corretto: PS-005.
- NON provato: telefono, sfondo vero della mappa, 3D insieme ai sentieri. Nessun commit.

## 2026-12-16 (11:25) - Studente A (Max) - Percorso a piedi senza statale verso qualsiasi punto (D36)
- Richiesta di Max: tenere premuto sulla mappa e farsi portare lì a piedi, su sentieri o strade secondarie e non sulla statale.
- Modificati: `lib/percorso.ts`, `mappa.tsx`, `scheda-luogo.tsx`, `scheda-percorso.tsx`, `index.tsx`, `informazioni.tsx`.
- Test (eseguiti da Claude): pressione lunga in un browser con tocchi simulati (dito fermo, trascinamento, due dita, segnaposto, tocco breve); calcolo dei percorsi simulato su 40 casi con dati OSM veri, risultati in D36. Type-check: nessun errore nuovo.
- NON provato: telefono e servizio OpenRouteService vero. Nessun commit.
- Imparato: per evitare una strada non bisogna bloccare gli incroci, altrimenti si bloccano anche le strade che la attraversano.

## 2026-12-16 (11:50) - Studente A (Max) - Percorsi bloccati: cambiato l'indirizzo del servizio (PS-006)
- Max ha provato sul telefono: nessun percorso veniva calcolato. Causa: il vecchio indirizzo di OpenRouteService è stato spento il 24 novembre 2026.
- Modificato: `lib/percorso.ts` (nuovo indirizzo, messaggi d'errore distinti). Type-check senza errori nuovi. NON ancora provato con il servizio vero. Nessun commit.

## 2026-12-16 (12:05) - Studente A (Max) - Percorsi provati; avvisi sui punti esistenti
- Max ha provato sul telefono dopo il cambio di indirizzo (PS-006): "funziona alla grande". Non è stato dettagliato quali casi ha provato.
- Richiesta di Max: poter mettere un avviso su un punto già esistente, non solo vicino.
- Modificati: `index.tsx` (toccando un punto mentre si mette un avviso, l'avviso prende le sue coordinate), `form-avviso.tsx` (mostra il nome del punto), `mappa.tsx` (il simbolo "!" va nell'angolo dell'icona).
- Nessuna modifica al database: l'avviso salva le stesse coordinate del punto, non un collegamento al punto.
- Test (eseguiti da Claude): tocchi simulati in un browser su fontana e avviso sovrapposti; type-check senza errori nuovi. NON provati: telefono e salvataggio. Nessun commit.

## 2026-12-16 (12:15) - Studente A (Max) - Sentieri selezionabili (D42)
- Richiesta di Max: poter selezionare anche i sentieri.
- Creati: `lib/sentieri.ts`, `components/scheda-sentiero.tsx`. Modificati: `mappa.tsx`, `index.tsx`, `form-avviso.tsx`, `strumenti/sentieri_geojson.py` (più dati nel file dell'app).
- Test (eseguiti da Claude): tocchi simulati in un browser su 19 sentieri veri nella zona di Cogne, tutti riconosciuti, 14 con più sentieri nello stesso punto; type-check senza errori nuovi. NON provato sul telefono. Nessun commit.

## 2026-12-16 (12:15) - Studente A (Max) - Prova sul telefono e commit
- Max ha provato sul telefono le modifiche di oggi: "funziona". Non è stato dettagliato quali casi ha provato.
- Commit su `dev-studente-A`. Lasciato fuori `dati-sentieri/sentieri.zip` (25 MB, aggiunto al `.gitignore`): per rieseguire `strumenti/sentieri_geojson.py` serve averlo nella cartella.

## 2026-12-16 (12:30) - Studente A (Max) - Interfaccia ripulita (D43)
- Richiesta di Max: rivedere lo stile dell'interfaccia (emoji e simili) e sistemare ciò che sembra fatto dall'IA, lasciando le icone dei punti d'acqua.
- Creati: `icona.tsx`, `pulsante.tsx`, `scheda.tsx`. Modificati: tutte le schede, i moduli, il menu a ventaglio, i pulsanti della mappa, `profilo.tsx`, `index.tsx`, `app-tabs.tsx`, `theme.ts`.
- Test (eseguiti da Claude): schede e moduli disegnati in un browser con dati finti; type-check senza errori nuovi. NON provato sul telefono, dove le icone di iPhone sono diverse da quelle viste nel browser. Nessun commit.
- 12:27 - Max approva il nuovo aspetto ("molto più bella così"). Commit su `dev-studente-A`.

## 2026-12-16 (12:45) - Studente A (Max) - Più foto e foto aggiornate (D44)
- Richiesta di Max: più foto per fontana (fino a 5) e la possibilità di mandare una foto aggiornata se la fontana è cambiata.
- Creati: `components/fila-foto.tsx`, `database/16_foto_aggiornate.sql`, `database/prove/16_prova_foto.sql`. Modificati: `foto-punto.tsx`, `scheda-punto.tsx`, `form-punto.tsx`, `lib/foto.ts`, `hooks/use-foto.ts`.
- Test (eseguiti da Claude): script SQL e prova su un PostgreSQL locale con le parti di Supabase simulate, 8 controlli su 8; schermate viste in un browser con foto finte; type-check senza errori nuovi.
- NON fatto: esecuzione su Supabase, prova sul telefono, commit.
- 13:05 - Max ha eseguito lo script su Supabase e riferisce: "funziona sul database". Resta da provare l'app sul telefono.

## 2026-12-17 - Studente A (Max) - Rimessi gli azzurri (D43)
- Richiesta di Max: rimettere i colori della palette di prima.
- Causa: con D43 gli azzurri scritti a mano (`#7dd3fc`, `#e0f7ff`, `#9ec5ff`) erano diventati bianco o grigio chiaro.
- Modificati: `theme.ts` (nuovi `cielo` e `ghiaccio`, `suScuro` riportato a `#9ec5ff`), `menu-ventaglio.tsx`, `index.tsx`.
- Test: solo type-check (Claude). NON provato sul telefono. Nessun commit.

## 2026-12-17 (15:50) - Studente A (Max) - Comandi più visibili (D45)
- Richiesta di Max: colori che spiccano di più sui comandi più usati e bordo colorato ai cerchi con il numero di fontane.
- Modificati: `theme.ts`, `pulsante.tsx`, `menu-ventaglio.tsx`, `mappa.tsx`, `index.tsx`, `scheda-luogo.tsx`, `scheda-percorso.tsx`. Tolto `ghiaccio`, rimesso poco prima e non più usato.
- Test: type-check e calcolo del contrasto (Claude). NON provato sul telefono. Nessun commit.
- Dopo lo schizzo dei colori di D45, Max: "molto meglio". Prova sul telefono non confermata.

## 2026-12-17 (15:55) - Studente A (Max) - Informazioni con menu a tendina
- Richiesta di Max: trovare più facilmente le informazioni.
- Creato: `components/tendina.tsx`. Modificato: `app/informazioni.tsx` (8 sezioni, testi invariati).
- Scelta: l'avviso "non garantisce che l'acqua sia sicura" resta fuori dalle tendine, perché riguarda la sicurezza.
- Test: type-check e confronto automatico dei testi prima/dopo (Claude). NON provato sul telefono. Nessun commit.

## 2026-12-17 (16:10) - Studente A (Max) - Confine dettagliato (D46)
- Richiesta di Max: rifinire nel dettaglio il confine della valle.
- Creati: `strumenti/confine_vda.py`, `database/17_confine_dettagliato.sql`. Modificati: `confine-vda.ts` (279 -> 1058 punti), `confini.ts`, `mappa.tsx` (bordo bianco), `informazioni.tsx`.
- Test (eseguiti da Claude): file 15 e 17 su un PostgreSQL locale con PostGIS; 3000 punti vicini al bordo; punto fuori rifiutato; annullamento se un punto salvato è fuori; type-check.
- NON fatto: esecuzione su Supabase, prova sul telefono, commit.
- Max chiede un confine ancora più preciso. Il file ISTAT usato in D46 è già semplificato all'origine: serve un'altra fonte.
- Fonti valutate: Regione (SCT Outil, limiti amministrativi ufficiali; servono registrazione e SPID) e OpenStreetMap (libero, ODbL, stessi dati della mappa di base).
- Creato `strumenti/scarica_confine_osm.py`, provato da Claude solo con dati finti. Da eseguire dal Terminale di Max; poi si confronta il contorno e si decide. Il file SQL 17 va aspettato: sarà rifatto con il nuovo contorno.
- 16:01 - Max esegue lo script: i tre server Overpass non rispondono (errore 502 e pagine di errore). Aggiunto Nominatim come prima fonte, Overpass resta di riserva. Nuova versione da eseguire.
- 16:03 - Max esegue la nuova versione: scaricati 7256 punti da Nominatim.
- Confronto con ISTAT e con i sentieri della Regione, poi scelta di OpenStreetMap (D47). Rigenerati `confine-vda.ts` e `database/17_confine_dettagliato.sql`; aggiornati crediti e documenti.
- Test (eseguiti da Claude): contorno valido, 3000 punti vicini al bordo, file 17 su PostgreSQL locale (anche rieseguito e con un punto fuori), type-check. NON fatto: Supabase, telefono, commit.
- 16:12 - Max rinuncia ai dati della Regione (procedura troppo lunga): resta OpenStreetMap.
- 16:15 - Alla richiesta di eseguire il file 17 e guardare confine, colori, tendine e foto sul telefono, Max risponde "fatto", senza segnalare problemi. Non ha detto quali prove ha fatto. Commit su `dev-studente-A`.

## 2026-12-17 (16:45) - Studente A (Max) - Voti anonimi, traguardi e passaporto (D48, D49, D50)
- Richiesta di Max: rendere l'app più simile a un gioco, con traguardi nel Profilo e un passaporto di timbri. Durante il lavoro Max ha chiesto che per timbrare serva una foto, non solo la posizione.
- Creati: `database/18_voti_privati.sql`, `database/19_timbri.sql`, `database/prove/18_19_prova_voti_e_timbri.sql`, `lib/timbri.ts`, `lib/traguardi.ts`, `hooks/use-timbri.ts`, `hooks/use-traguardi.ts`, `components/traguardi.tsx`, `components/passaporto.tsx`, `components/timbra-punto.tsx`.
- Modificati: `profilo.tsx`, `informazioni.tsx`, `scheda-punto.tsx`, `segnala-punto.tsx`, `icona.tsx`, `lib/foto.ts`.
- Problema trovato: chiunque poteva leggere chi aveva votato cosa (contro SEC-013). Soluzione: D48.
- Test (eseguiti da Claude): file 18 e 19 e relativa prova su un PostgreSQL locale con le parti di Supabase simulate, 14 controlli su 14; schermate viste in un browser con dati finti; type-check senza errori nuovi.
- NON fatto: esecuzione su Supabase, prova sul telefono (fotocamera e foto private comprese), commit.
- Cosa abbiamo imparato: una regola importante (niente timbro senza foto) va messa nel database, non solo nell'app.
- Attività successive: eseguire i file 18 e 19, provare sul telefono, sentire Mayo. Segnate per dopo le notifiche (RF-074).

## 2026-12-17 (19:10) - Studente A (Max) - Confine spento per un test (TEMPORANEO)
- Richiesta di Max: togliere il confine della valle per un test e rimetterlo quando lo dirà.
- Modificati: `lib/confini.ts` (`CONFINE_ATTIVO = false`), `mappa.tsx` (linea nascosta). Creati: `database/prove/confine_1_spegni.sql` e `confine_2_riaccendi.sql`.
- 19:08 - Max chiede di rimetterlo: `confini.ts` e `mappa.tsx` riportati alla versione dell'ultimo commit. Esito del test non riferito.
- `confine_2_riaccendi.sql` serve solo se su Supabase era stato eseguito `confine_1_spegni.sql` (non risulta).
- Test (Claude): i due script su un PostgreSQL locale, con un confine semplificato: spegnimento, blocco se resta un punto fuori, riaccensione.

## 2026-12-18 (12:05) - Studente A (Max) - Pulsante "Timbra" non visibile
- Problema (Max): nella scheda della fontana manca il pulsante per timbrare.
- Causa trovata nel codice: senza accesso o con un errore del database il pulsante spariva senza spiegazioni. Causa probabile nel caso di Max: file 19 non eseguito su Supabase. Max riferisce poi "fatto", senza dettagli.
- Soluzione: al posto del pulsante compare il motivo ("Accedi dal Profilo...", "manca la tabella nel database"...). Modificati: `timbra-punto.tsx`, `lib/timbri.ts`.
- Test: type-check (Claude). NON provato sul telefono. Nessun commit.
