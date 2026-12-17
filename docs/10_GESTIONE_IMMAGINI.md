# 10 - Gestione delle immagini

> Documento di studio. Stato al 2026-12-16. Decisione: D22. Privacy: `08_GPS.md` e informazioni nell'app.

## Cos'è
Ogni punto può avere fino a 5 foto normali, più le foto aggiornate (15 in tutto). I file stanno in **Supabase Storage** (un "archivio di file"), nel contenitore (**bucket**) `foto-punti`; la tabella `foto_punti` collega ogni file al suo punto.

## Perché serve
Una foto aiuta a riconoscere il punto. Va però tenuta piccola (spazio gratuito limitato) e senza dati inutili.

## Come funziona
1. L'utente scatta o sceglie una foto (`expo-image-picker`). Prima si controlla che sia **entro 50 m dal punto** (`controllaArea`, GPS letto una volta sola, precisione richiesta ≤ 50 m).
2. L'app **riduce e ricodifica in JPEG** (`expo-image-manipulator`): immagine max 1280 px e miniatura max 400 px.
3. Carica i due file nella propria cartella `<id utente>/<nome>.jpg` e `_mini.jpg`.
4. Inserisce una riga in `foto_punti`.
5. Chiunque può vedere le foto (bucket pubblico in lettura). Si possono eliminare solo le proprie. Si può **segnalare** una foto (3 motivi: non è il punto, persone riconoscibili, inappropriata): le segnalazioni le leggono solo gli admin.

## Foto aggiornate
Se il punto è cambiato (rifatto, danneggiato, tolto) chi è sul posto manda una foto e sceglie cosa è cambiato. La colonna `cambiamento` di `foto_punti` contiene la risposta; è vuota (`null`) nelle foto normali.
- Si può mandare anche con 5 foto già presenti: una al giorno per utente sullo stesso punto, massimo 15 foto in tutto.
- Le vecchie foto **non si cancellano**: l'app mostra le 5 più recenti e le altre si aprono con un tocco. Così nessuno può far sparire le foto degli altri.
- La data la mette il database (`creato_il = now()` nella regola): l'app ordina per data e nessuno deve poterla falsare.

## Limiti e regole nel database
Solo JPEG, 2 MB per file; max 5 foto normali per punto (15 contando quelle aggiornate) e 10 foto al giorno per utente; un utente scrive solo nella propria cartella; un utente bloccato non può caricare.

## Cose non verificate (onestà)
- I metadati **EXIF** (posizione, data) dovrebbero sparire con la ricodifica, ma **non è stato verificato** aprendo un file caricato.
- Il controllo dei 50 m è un deterrente, non una garanzia (il GPS sbaglia di qualche metro).
- Nessun controllo automatico del contenuto delle foto (moderazione solo tramite segnalazioni).

## Cosa dobbiamo sapere spiegare
1. Perché si riducono le foto prima di caricarle.
2. Cos'è un bucket e come le regole limitano chi scrive dove.
3. Perché si controlla la posizione (e perché solo a 50 m).
4. Cosa non garantiamo (EXIF, contenuto).

## Domande possibili
- *Una foto può rivelare dove abito?* Se i metadati non sono rimossi, potrebbe: abbiamo previsto la ricodifica, ma non l'abbiamo ancora verificato.
- *Cosa succede a una foto segnalata?* Va agli admin, che possono toglierla dal pannello di Supabase.
