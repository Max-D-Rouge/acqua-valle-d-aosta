-- Fine del test: riaccende il controllo del confine spento da confine_1_spegni.sql. Si può rieseguire senza danni.
-- Se durante il test sono stati salvati punti o avvisi fuori dalla valle, si ferma, li elenca e NON cambia nulla:
-- decidi tu se eliminarli (dal Table Editor), poi riesegui questo file.
begin;

do $$
declare
  elenco text;
begin
  select string_agg(riga, E'\n') into elenco from (
    select 'punto "' || nome || '" id ' || id || ' (' || lat || ', ' || lon || ')' as riga
      from public.punti where not public.dentro_valle_daosta(lat, lon)
    union all
    select 'avviso ' || id || ' (' || lat || ', ' || lon || ')'
      from public.avvisi where not public.dentro_valle_daosta(lat, lon)
  ) fuori;
  if elenco is not null then
    raise exception E'Fuori dal confine, il controllo resta spento:\n%', elenco;
  end if;
end;
$$;

alter table public.punti drop constraint if exists punti_dentro_valle_daosta;
alter table public.punti add constraint punti_dentro_valle_daosta check (public.dentro_valle_daosta(lat, lon));
alter table public.avvisi drop constraint if exists avvisi_dentro_valle;
alter table public.avvisi add constraint avvisi_dentro_valle check (public.dentro_valle_daosta(lat, lon));

commit;
