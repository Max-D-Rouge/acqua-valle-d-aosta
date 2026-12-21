-- Voti anonimi: non si vede più CHI ha votato, solo QUANTI voti ci sono (decisione D48, requisito SEC-013). Creato il 2026-12-17.
-- Da incollare nel "SQL Editor" di Supabase ed eseguire DOPO 17_confine_dettagliato.sql. Si può rieseguire senza danni.
--
-- Prima: chiunque, anche senza account, poteva leggere dalla tabella "segnalazioni" l'autore e la data di ogni voto
-- (quindi capire dove era stata una persona). Ora ognuno legge solo i propri voti.

begin;

drop policy if exists "tutti possono leggere le segnalazioni" on public.segnalazioni;
drop policy if exists "ognuno legge i propri voti" on public.segnalazioni;
create policy "ognuno legge i propri voti"
  on public.segnalazioni for select
  to authenticated
  using (autore = (select auth.uid()));

-- I conteggi restano pubblici: la funzione restituisce solo i totali di un punto, mai gli autori né le date.
-- "security definer": gira con i permessi del proprietario, altrimenti conterebbe solo i voti di chi la chiama.
create or replace function public.voti_punto(punto uuid)
returns table (campo text, valore text, voti integer)
language sql
stable
security definer
set search_path = public
as $$
  select s.campo, s.valore, count(*)::integer
  from public.segnalazioni s
  where s.punto_id = punto
  group by s.campo, s.valore;
$$;
revoke all on function public.voti_punto(uuid) from public;
grant execute on function public.voti_punto(uuid) to anon, authenticated;

commit;
