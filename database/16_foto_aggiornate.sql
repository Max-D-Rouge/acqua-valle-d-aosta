-- Foto aggiornate: "la fontana è cambiata, ecco com'è ora". Creato il 2026-12-16.
-- Da incollare nel "SQL Editor" di Supabase ed eseguire UNA volta sola, DOPO 15_confine_vero_postgis.sql.
--
-- Prima: massimo 5 foto per punto, poi nessuno poteva più aggiungerne.
-- Ora: una foto può dire anche COSA è cambiato. Queste foto si possono mandare anche quando ce ne sono già 5.
-- Le foto vecchie non si cancellano: l'app mostra per prime le 5 più recenti.

begin;

-- null = foto normale; altrimenti la foto segnala un cambiamento.
alter table public.foto_punti
  add column cambiamento text
  constraint foto_cambiamento_valido check (cambiamento in ('rifatta', 'danneggiata', 'non_c_e_piu', 'altro'));

drop policy "utenti collegati aggiungono foto" on public.foto_punti;
create policy "utenti collegati aggiungono foto"
  on public.foto_punti for insert
  to authenticated
  with check (
    autore = (select auth.uid())
    and percorso like (select auth.uid()::text) || '/%'
    -- La data la mette il database: ora che l'app ordina le foto per data, nessuno deve poterla falsare.
    and creato_il = now()
    and (
      -- foto normale: come prima, massimo 5 per punto
      (cambiamento is null
        and (select count(*) from public.foto_punti f where f.punto_id = foto_punti.punto_id) < 5)
      or
      -- foto aggiornata: massimo 15 foto in tutto per punto e una al giorno per utente sullo stesso punto
      (cambiamento is not null
        and (select count(*) from public.foto_punti f where f.punto_id = foto_punti.punto_id) < 15
        and not exists (
          select 1 from public.foto_punti f
          where f.punto_id = foto_punti.punto_id and f.autore = (select auth.uid())
            and f.cambiamento is not null and f.creato_il > now() - interval '1 day'
        ))
    )
    and (select count(*) from public.foto_punti f
         where f.autore = (select auth.uid()) and f.creato_il > now() - interval '1 day') < 10
    and (select public.utente_non_bloccato())
  );

commit;
