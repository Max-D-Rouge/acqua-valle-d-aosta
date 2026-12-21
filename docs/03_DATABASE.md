# 03 - Database

> Documento di studio. Stato al 2026-11-16. I file SQL sono in `database/` e vanno eseguiti **in ordine** nel "SQL Editor" di Supabase, una volta sola ciascuno.

## Cos'è
Un database è un insieme di **tabelle** (come fogli di calcolo con colonne fisse). Usiamo **PostgreSQL**, il database di Supabase. **SQL** è il linguaggio per chiedergli cose.

## Perché serve
Per conservare in modo condiviso e sicuro i punti d'acqua, i voti, le foto e gli utenti, uguali per tutti i telefoni.

## Come funziona (concetti usati)
- **Chiave primaria / chiave esterna**: ogni riga ha un `id`; una colonna come `punto_id` rimanda all'`id` di un'altra tabella.
- **Vincolo (`check`)**: regola che il database fa rispettare sempre (es. `tipo` solo tra 4 valori).
- **RLS (Row Level Security)**: senza regole esplicite nessuno legge né scrive; ogni "policy" dice chi può fare cosa.
- **Funzione `security definer`**: gira con i permessi del proprietario; serve quando un utente deve ottenere un effetto che non può fare direttamente (es. cancellare il proprio account).
- **Trigger**: funzione che parte da sola quando una riga cambia (es. 3 voti uguali cambiano lo stato del punto).

## Le tabelle (nostro progetto)
| Tabella | A cosa serve | File |
|---|---|---|
| `punti` | i punti d'acqua: nome, comune, frazione, tipo, lat, lon, potabile, stato, bottiglia, accesso, carrozzina, stagionalità, autore | 01, 02, 03, 06, 12 |
| `segnalazioni` | i voti sui punti, 6 domande, un voto per utente e domanda | 04, 05, 12 |
| `modifiche_punto` | registro dei cambiamenti automatici fatti dai voti | 06 |
| `profili` | nome utente pubblico (unico, senza distinguere maiuscole); l'email resta in `auth.users` | 07 |
| `segnalazioni_utenti` | segnalazioni di utenti contro altri utenti, con stato (nuova / confermata / respinta) | 08, 14 |
| `avvisi` | avvisi temporanei sulla mappa (sentiero chiuso...), scadono dopo 48 ore | 10 |
| `foto_punti` | collega le foto (nel bucket `foto-punti`) ai punti | 11 |
| `segnalazioni_foto` | segnalazioni di singole foto (3 motivi) | 13 |
| `timbri` | passaporto: quali fontane ha visitato un utente e in che giorno; le foto sono nel contenitore privato `timbri` | 19 |
| `blocchi` | utenti bloccati per un periodo; l'app può solo leggere i propri | 14 |

## Funzioni e trigger principali
- `aggiorna_punto_da_segnalazioni()` (04/05/06): con almeno 3 voti uguali cambia il dato del punto e scrive in `modifiche_punto`.
- `elimina_mio_account()` (08): l'utente cancella il proprio account; i suoi punti restano sulla mappa senza autore.
- `utente_non_bloccato()` e `controlla_blocchi_da_valutazione()` (14): le regole di scrittura controllano che l'utente non sia bloccato; i blocchi nascono quando un admin valuta le segnalazioni.
- `voti_punto(punto)` (18): quanti voti ha ogni risposta, senza dire di chi sono.
- `dentro_valle_daosta(lat, lon)` (15): controllo col confine vero (PostGIS).
- `invia_avviso_email(...)` (14, e il trigger di 08): chiama il servizio email; un errore qui **non** deve mai impedire di salvare.

## Il confine (file 09, 15 e 17)
Prima (09): un rettangolo di latitudine e longitudine. Poi (15, D38): la funzione `dentro_valle_daosta` con il contorno ISTAT semplificato a circa 100 m (279 punti). I vincoli `punti_dentro_valle_daosta` e `avvisi_dentro_valle` ora usano la funzione. Infine (17, D47, eseguito da Max il 2026-12-17): stessa funzione con il contorno di OpenStreetMap (7256 punti). Il contorno è duplicato (TypeScript e SQL): `strumenti/confine_vda.py` crea entrambi i file dallo stesso originale. Il database ha l'ultima parola: il controllo vale anche se qualcuno scrive senza passare dall'app.

## Sicurezza dei dati
- Lettura pubblica di punti, totali dei voti, profili (nomi utente), avvisi in corso e foto.
- Privati, li legge solo chi li ha creati: i singoli voti (18, D48), i timbri e le loro foto (19, D50).
- Un timbro è accettato solo se la foto di quel punto è già nel contenitore `timbri`.
- Scrittura solo da utenti collegati, a proprio nome, e non bloccati.
- Segnalazioni di utenti e di foto: **non leggibili dall'app**, solo dagli amministratori dal pannello Supabase.
- Limiti contro gli abusi: massimo 5 foto per punto e 10 foto al giorno per utente; un solo voto per domanda; avvisi al massimo 3 giorni.

## Prove fatte (vedi `12_TEST.md`)
- `database/prove/14_prova_blocchi.sql`: 9 controlli su 9 superati (2026-11-16, rieseguita dopo il file 15 con lo stesso esito).
- `database/prove/15_prova_confine.sql`: 14 località su 14 corrette (2026-11-16).
- `database/prove/18_19_prova_voti_e_timbri.sql`: 14 controlli su 14 su un PostgreSQL locale (2026-12-17); da eseguire su Supabase.
- Per le altre tabelle (01-13) non ci sono prove SQL scritte: sono state usate dall'app, ma non c'è un test sistematico.

## Cosa dobbiamo sapere spiegare
1. Differenza tra tabella, riga, colonna, chiave esterna.
2. Cos'è la RLS e un esempio di policy (es. "ognuno rimuove i propri avvisi").
3. Perché la regola dei 3 voti sta in un trigger e non nell'app (D30).
4. Perché `blocchi` è una tabella a parte e non una colonna di `profili` (ognuno può modificare il proprio profilo e si toglierebbe il blocco da solo).
5. Perché i punti restano quando un utente elimina l'account.

## Domande possibili
- *Cosa impedisce a qualcuno di scrivere un punto fuori dalla Valle?* Il vincolo `check` con `dentro_valle_daosta`.
- *Cosa succede se due persone votano insieme?* Il voto è unico per utente/punto/domanda (`unique`), e la regola dei 3 voti si ricalcola a ogni voto.
- *Come fate a mostrare i totali se nessuno può leggere i voti degli altri?* Con `voti_punto`, una funzione `security definer`: gira con i permessi del proprietario e restituisce solo i numeri.
- *Si può avere un timbro senza andare alla fontana?* Senza foto no, lo impedisce il database. Con una foto falsa e la posizione truccata sì: è un limite noto (D50).
- *I vostri dati sono sicuri?* Sono protetti da RLS; limiti noti: account falsi possono votare (D30), chi viene bloccato può aggirare il blocco con un nuovo account (D37).
