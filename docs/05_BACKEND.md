# 05 - Backend

> Documento di studio. Stato al 2026-11-16.

## Cos'è
Il backend è la parte che sta "dietro" l'app: dove si conservano i dati e si applicano le regole. Noi **non abbiamo scritto un server**: usiamo **Supabase**, un servizio che offre database PostgreSQL, login e archivio di file.

## Perché serve
Per condividere i dati tra tutti i telefoni e far rispettare le regole in un luogo che l'utente non può modificare.

## Come funziona
L'app usa `@supabase/supabase-js` per fare richieste. Una **API** è un modo in cui due programmi si parlano: Supabase espone automaticamente un'API sulle nostre tabelle. Esempio di lettura (`hooks/use-punti.ts`):
```ts
const { data, error } = await supabase.from('punti').select('id, nome, ...');
```
Le richieste usano la chiave *pubblica* (anon): cosa può fare davvero chi la possiede lo decidono le **regole RLS** (vedi `03_DATABASE.md`).

## Nel nostro progetto
- **Auth** di Supabase: registrazione, login, sessione (vedi `07_AUTENTICAZIONE.md`).
- **Funzioni nel database** richiamate dall'app (es. `elimina_mio_account`) o da trigger.
- **Storage**: bucket `foto-punti` (vedi `10_GESTIONE_IMMAGINI.md`).
- **Email di avviso**: il database chiama (con `pg_net`) un servizio Google Apps Script; l'indirizzo del servizio è un segreto nel **Vault** di Supabase, non nei file. Stato: PS-002 aperto.
- **Servizi esterni** chiamati direttamente dall'app: ORS (percorsi), Nominatim (comune/frazione, info luoghi), tessere mappa.
- **Amministrazione**: gli admin (Max e Mayo) valutano le segnalazioni dal pannello di Supabase (Table Editor), cambiando lo `stato` in `segnalazioni_utenti`.

## Limiti conosciuti
- La chiave ORS è nell'app. Il rimedio previsto è un piccolo server nostro che la tenga segreta (non fatto).
- Piano gratuito di Supabase: limiti di spazio (1 GB di file, 5 GB di traffico, verificati l'11/11); il progetto in pausa per inattività è un rischio da controllare (non verificato).
- Nessun pannello di amministrazione nell'app: si lavora dal pannello di Supabase.

## Cosa dobbiamo sapere spiegare
1. Cosa fa Supabase al posto di un server nostro.
2. Differenza tra chiave pubblica (nell'app, ok) e chiave segreta (mai nel repository).
3. Perché le funzioni `security definer` sono delicate.
4. Come funziona il flusso: segnalazione → valutazione admin → blocco.

## Domande possibili
- *Se la chiave è dentro l'app, qualcuno non può usarla?* Può usarla, ma può fare solo ciò che le regole RLS permettono.
- *Dove sono le password?* In Supabase Auth, che le conserva cifrate; noi non le vediamo mai.
- *Perché non un backend vostro?* Più lavoro e più manutenzione, per un progetto scolastico non necessario (D28/D29).
