-- Passaporto delle fontane: i timbri (decisione D50). Creato il 2026-12-17.
-- Da incollare nel "SQL Editor" di Supabase ed eseguire UNA volta sola, DOPO 18_voti_privati.sql.
--
-- Un timbro = "sono stato a questa fontana". Serve una foto scattata sul posto: senza foto il database rifiuta il timbro.
-- Timbri e foto sono PRIVATI: li vede solo chi li ha fatti (e gli amministratori dal pannello).

begin;

-- 1) Contenitore PRIVATO delle foto dei timbri (public = false: i file non hanno un indirizzo pubblico).
--    Foto piccole: massimo 300 KB, solo JPEG.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('timbri', 'timbri', false, 307200, array['image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Il nome del file è fisso: "<id utente>/<id punto>.jpg". Così c'è al massimo una foto per utente e per punto.
create policy "timbri: carica la propria foto"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'timbri'
    and exists (
      select 1 from public.punti p
      where objects.name = (select auth.uid()::text) || '/' || p.id::text || '.jpg'
    )
  );

create policy "timbri: vede le proprie foto"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'timbri' and (storage.foldername(name))[1] = (select auth.uid()::text));

create policy "timbri: cancella le proprie foto"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'timbri' and (storage.foldername(name))[1] = (select auth.uid()::text));

-- 2) I timbri. Niente ora e niente coordinate: solo il giorno.
create table public.timbri (
  utente uuid not null default auth.uid() references auth.users (id) on delete cascade,
  punto_id uuid not null references public.punti (id) on delete cascade,
  giorno date not null default (now() at time zone 'Europe/Rome')::date,
  -- un solo timbro per utente e per punto
  primary key (utente, punto_id)
);
create index timbri_punto_idx on public.timbri (punto_id);

alter table public.timbri enable row level security;

create policy "ognuno vede i propri timbri"
  on public.timbri for select
  to authenticated
  using (utente = (select auth.uid()));

-- Si timbra solo a proprio nome, con la data di oggi e solo se la foto è già stata caricata.
create policy "ognuno timbra per sé con una foto"
  on public.timbri for insert
  to authenticated
  with check (
    utente = (select auth.uid())
    and giorno = (now() at time zone 'Europe/Rome')::date
    and exists (
      select 1 from storage.objects o
      where o.bucket_id = 'timbri'
        and o.name = (select auth.uid()::text) || '/' || timbri.punto_id::text || '.jpg'
    )
  );
-- Nessuna regola di modifica o cancellazione: i timbri spariscono solo con l'account (o con il punto).

commit;
