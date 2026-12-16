# 02 - Architettura

> Documento di studio. Descrive ciò che l'app fa **davvero** (stato al 2026-11-16). Le parti non verificate sono segnate. Le decisioni sono in `DECISIONI_TECNICHE.md` (D20, D28, D29, D37, D38).

## Cos'è
L'architettura è la divisione del progetto in parti e il modo in cui parlano tra loro. Per AcquaVDA le parti sono tre: **l'app** (cosa vede l'utente), **Supabase** (database, login, file delle foto) e **servizi esterni** (mappe, percorsi, indirizzi).

## Perché serve
Senza uno schema chiaro, due studenti che lavorano su computer diversi modificano le stesse cose in modo diverso. Con una divisione chiara ognuno sa dove mettere il codice e dove cercare un problema.

## Come funziona
```
Telefono (app Expo / React Native)
 ├── schermate (src/app) e componenti (src/components)
 ├── mappa: una pagina web (MapLibre) dentro una WebView  <──>  l'app (messaggi)
 │
 ├──> Supabase (progetto nostro)
 │      ├── Auth: registrazione, login, sessione
 │      ├── PostgreSQL: tabelle, regole RLS, funzioni, trigger
 │      └── Storage: foto dei punti
 │
 └──> Servizi esterni (solo quando serve)
        ├── OpenFreeMap: stile e tessere della mappa
        ├── EOX e AGEA: foto satellitari; Terrarium: rilievo 3D
        ├── OpenRouteService (ORS): percorsi a piedi e in auto
        └── Nominatim (OpenStreetMap): comune/frazione e info di un luogo
```
Una parte in più, fuori dall'app: un piccolo servizio **Google Apps Script** (`servizi/avviso-email.gs`) che il database chiama per mandare email di avviso agli amministratori. Stato: **PS-002 aperto**, le email non risultano ancora affidabili.

## Nel nostro progetto
- **Non c'è un backend scritto da noi.** L'app parla direttamente con Supabase con la libreria `@supabase/supabase-js`. La sicurezza non sta in un server nostro ma nelle **regole del database** (RLS, vincoli, trigger): valgono anche se qualcuno aggira l'app.
- **Cartelle principali**
  | Cartella | Contenuto |
  |---|---|
  | `app-mobile/src/app` | le schermate (`index.tsx` = mappa, `profilo.tsx`, `informazioni.tsx`) |
  | `app-mobile/src/components` | schede, form, mappa, pulsanti |
  | `app-mobile/src/hooks` | funzioni che leggono dati (`use-punti`, `use-sessione`, `use-blocco`, `use-navigazione`...) |
  | `app-mobile/src/lib` | funzioni di supporto (`supabase`, `percorso`, `foto`, `confini`, `geo`, `luogo`) |
  | `app-mobile/src/data` | dati fissi (contorno della Valle, icone) |
  | `database/` | i file SQL numerati 01-15, da eseguire in ordine in Supabase |
  | `database/prove/` | prove SQL che si annullano da sole |
  | `strumenti/` | script Python di analisi (non fanno parte dell'app) |
  | `docs/` | questa documentazione |
- **Chiavi**: l'indirizzo e la chiave *pubblica* di Supabase e la chiave ORS stanno in `app-mobile/.env` (non va su GitHub). Attenzione: le variabili `EXPO_PUBLIC_*` finiscono **dentro l'app**, quindi chi smonta l'app può leggerle. Per Supabase è previsto (la chiave pubblica è protetta dalle regole RLS); per ORS è un limite noto (vedi sotto).
- **Due sviluppatori, un repository**: rami `main`, `dev-studente-A`, `dev-studente-B` (vedi `11_GIT.md`).

## Codice importante
Il collegamento a Supabase (`src/lib/supabase.ts`): una sola riga crea il "cliente" usato da tutta l'app; la sessione è salvata sul telefono con AsyncStorage.
```ts
export const supabase = createClient(url, chiave, { auth: { storage: archivio, ... } });
```

## Limiti conosciuti
- La chiave ORS è nell'app: andrebbe spostata su un server nostro.
- Le email di avviso passano da Google Apps Script: non verificato in modo affidabile (PS-002).
- Il servizio OpenFreeMap non garantisce continuità (D08). Nota: in `DECISIONI_TECNICHE.md` D08 risulta ancora "DA DECIDERE", ma il codice usa già OpenFreeMap (`https://tiles.openfreemap.org/styles/liberty`): la decisione va aggiornata.

## Cosa dobbiamo sapere spiegare
1. Perché non abbiamo scritto un server nostro (D28/D29: meno cose da mantenere, Supabase offre login, database e file).
2. Perché le regole di sicurezza stanno nel database e non nell'app.
3. Cosa viaggia verso servizi esterni e cosa no (vedi `08_GPS.md`).
4. Dove vanno le chiavi e perché `.env` non va su GitHub.

## Domande possibili
- *Se un utente modifica l'app, può scrivere dati che non dovrebbe?* No per le regole RLS e i vincoli del database; l'app è solo una comodità.
- *Perché una WebView per la mappa?* Per usare MapLibre GL JS, che supporta stile, satellite e 3D (stato: scelta fatta nel codice; confrontare con D03/D28 nel file delle decisioni).
- *Cosa succede se Supabase è fermo?* La mappa si apre ma non arrivano i punti (offline non supportato, D21).
