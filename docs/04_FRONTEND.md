# 04 - Frontend (l'app)

> Documento di studio. Stato al 2026-11-16. Il frontend è la parte che l'utente vede e tocca.

## Cos'è
L'app è scritta in **TypeScript** (JavaScript con i tipi) con **React Native** (si scrivono schermate con componenti, e funziona su iPhone e Android) ed **Expo** (strumenti e librerie che semplificano sviluppo e prove). Le schermate sono gestite da **Expo Router**: ogni file in `src/app` è una schermata.

## Perché serve
Un'unica base di codice per iOS e Android, senza dover imparare due linguaggi (D28).

## Come funziona
- **Componente**: una funzione che restituisce un pezzo di interfaccia (es. `SchedaPercorso`).
- **Stato** (`useState`): dati che, cambiando, ridisegnano la schermata.
- **Hook**: funzioni `use...` che racchiudono logica riutilizzabile (es. `usePunti` legge i punti da Supabase).
- **Stili** con `StyleSheet.create`; i colori sono raccolti in `Palette` (`constants/theme.ts`, D39).

## Nel nostro progetto
| Schermata / parte | File |
|---|---|
| Mappa e tutto ciò che ci sta sopra | `app/index.tsx` |
| Profilo, login, registrazione, eliminazione account | `app/profilo.tsx` |
| Informazioni, privacy, crediti (menu a tendina: `components/tendina.tsx`) | `app/informazioni.tsx` |
| Scheda di un punto (voti, foto, percorso) | `components/scheda-punto.tsx` |
| Scheda di un luogo toccato sulla mappa | `components/scheda-luogo.tsx` |
| Aggiungere un punto / un avviso | `components/form-punto.tsx`, `form-avviso.tsx` |
| Percorso e navigazione | `scheda-percorso.tsx`, `scheda-navigazione.tsx`, `hooks/use-navigazione.ts` |
| Segnalare un utente / un punto / una foto | `segnala-utente.tsx`, `segnala-punto.tsx`, `foto-punto.tsx` |
| Traguardi nel Profilo | `components/traguardi.tsx`, `hooks/use-traguardi.ts`, `lib/traguardi.ts` |
| Passaporto e timbri | `components/passaporto.tsx`, `timbra-punto.tsx`, `hooks/use-timbri.ts`, `lib/timbri.ts` |
| Blocco utente | `hooks/use-blocco.ts` |

`app/index.tsx` è la schermata centrale: tiene lo stato di punto scelto, percorso, navigazione, avvisi, e decide quale scheda mostrare.

## Codice importante
Il percorso a piedi (D36): `calcolaPercorso` restituisce il percorso più diretto e, se passa sulla statale, anche un'alternativa; la scheda lascia scegliere.
```ts
return { percorso: diretto, alternativa };   // lib/percorso.ts
```
Avviso forte se la statale è almeno 1 km in tutto o un tratto è almeno 500 m (`scheda-percorso.tsx`).

## Limiti conosciuti
- Resta un errore di tipi in `mappa.tsx` (riga ~364, tipi della WebView) e uno in `app-tabs.web.tsx`: non impediscono di far partire l'app, sono noti e non nuovi.
- Provato su iPhone; **Android non provato** da noi.

## Cosa dobbiamo sapere spiegare
1. Cos'è un componente e cos'è lo stato.
2. Cos'è un hook e perché `usePunti` esiste.
3. Come l'app decide cosa mostrare (stato in `index.tsx`).
4. Perché è un'app nativa e non una pagina web (D28).

## Domande possibili
- *Che differenza c'è tra React e React Native?* React disegna pagine web; React Native disegna componenti nativi del telefono.
- *Che cos'è Expo e perché l'avete usato?* Strumenti pronti per sviluppo e test su telefono.
- *Come cambiate i colori dell'app?* Si cambiano i valori in `Palette`.
