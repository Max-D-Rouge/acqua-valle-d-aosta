-- PROVA di database/18 (voti anonimi) e database/19 (timbri). Si esegue nel SQL Editor di Supabase quando si vuole.
-- Crea utenti, voti e timbri FINTI, controlla i risultati e alla fine ANNULLA TUTTO (termina volutamente con un errore).
-- Il risultato si legge nel messaggio di errore "RISULTATO DELLA PROVA".
do $$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  p uuid; -- un punto qualsiasi già esistente
  q uuid; -- un secondo punto
  prima int;
  n int;
  esito text := '';
begin
  select id into p from public.punti order by id limit 1;
  select id into q from public.punti where id <> p order by id limit 1;
  if q is null then raise exception 'Servono almeno 2 punti nel database per fare la prova.'; end if;

  insert into auth.users (id, email) values (a, a::text || '@prova.invalid'), (b, b::text || '@prova.invalid');
  select count(*) into prima from public.segnalazioni where punto_id = p and campo = 'carrozzina' and valore = 'si';
  insert into public.segnalazioni (punto_id, autore, campo, valore) values (p, a, 'carrozzina', 'si'), (p, b, 'carrozzina', 'si');

  -- VOTI: A collegato
  perform set_config('request.jwt.claim.sub', a::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub', a::text, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select count(*) into n from public.segnalazioni where autore <> a;
  esito := esito || case when n = 0 then 'OK     ' else 'ERRORE ' end || '1) voti altrui leggibili da A = ' || n || ' (atteso 0)' || E'\n';
  select count(*) into n from public.segnalazioni where autore = a;
  esito := esito || case when n = 1 then 'OK     ' else 'ERRORE ' end || '2) voti propri leggibili da A = ' || n || ' (atteso 1)' || E'\n';
  select coalesce(sum(voti), 0) into n from public.voti_punto(p) where campo = 'carrozzina' and valore = 'si';
  esito := esito || case when n = prima + 2 then 'OK     ' else 'ERRORE ' end || '3) conteggio pubblico = ' || n || ' (atteso ' || prima + 2 || ')' || E'\n';
  insert into public.segnalazioni (punto_id, autore, campo, valore) values (p, a, 'carrozzina', 'no')
    on conflict (punto_id, autore, campo) do update set valore = excluded.valore;
  select count(*) into n from public.segnalazioni where autore = a and valore = 'no';
  esito := esito || case when n = 1 then 'OK     ' else 'ERRORE ' end || '4) A può ancora cambiare il proprio voto' || E'\n';

  -- TIMBRI: A collegato
  begin
    insert into public.timbri (punto_id) values (p);
    esito := esito || 'ERRORE 5) timbro accettato senza foto' || E'\n';
  exception when insufficient_privilege then
    esito := esito || 'OK     5) timbro senza foto rifiutato' || E'\n';
  end;
  begin
    insert into storage.objects (bucket_id, name) values ('timbri', b::text || '/' || p::text || '.jpg');
    esito := esito || 'ERRORE 6) A ha caricato una foto nella cartella di B' || E'\n';
  exception when insufficient_privilege then
    esito := esito || 'OK     6) foto nella cartella di un altro rifiutata' || E'\n';
  end;
  begin
    insert into storage.objects (bucket_id, name) values ('timbri', a::text || '/qualsiasi.jpg');
    esito := esito || 'ERRORE 7) accettato un file che non corrisponde a un punto' || E'\n';
  exception when insufficient_privilege then
    esito := esito || 'OK     7) file che non corrisponde a un punto rifiutato' || E'\n';
  end;
  insert into storage.objects (bucket_id, name) values ('timbri', a::text || '/' || p::text || '.jpg');
  begin
    insert into public.timbri (punto_id, giorno) values (p, current_date - 30);
    esito := esito || 'ERRORE 8) accettato un timbro con una data falsa' || E'\n';
  exception when insufficient_privilege then
    esito := esito || 'OK     8) timbro con una data falsa rifiutato' || E'\n';
  end;
  begin
    insert into public.timbri (punto_id) values (q);
    esito := esito || 'ERRORE 9) la foto di un punto è valsa per un altro' || E'\n';
  exception when insufficient_privilege then
    esito := esito || 'OK     9) la foto di un punto non vale per un altro' || E'\n';
  end;
  insert into public.timbri (punto_id) values (p);
  select count(*) into n from public.timbri;
  esito := esito || case when n = 1 then 'OK     ' else 'ERRORE ' end || '10) con la foto il timbro viene salvato: timbri di A = ' || n || ' (atteso 1)' || E'\n';
  begin
    insert into public.timbri (punto_id) values (p);
    esito := esito || 'ERRORE 11) accettati due timbri per lo stesso punto' || E'\n';
  exception when unique_violation then
    esito := esito || 'OK     11) secondo timbro sullo stesso punto rifiutato' || E'\n';
  end;

  -- B collegato: non vede nulla di A
  perform set_config('request.jwt.claim.sub', b::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub', b::text, 'role', 'authenticated')::text, true);
  select (select count(*) from public.timbri) + (select count(*) from storage.objects where bucket_id = 'timbri') into n;
  esito := esito || case when n = 0 then 'OK     ' else 'ERRORE ' end || '12) timbri e foto di A visibili a B = ' || n || ' (atteso 0)' || E'\n';

  -- Nessuno collegato
  execute 'reset role';
  perform set_config('request.jwt.claim.sub', '', true);
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  execute 'set local role anon';
  select (select count(*) from public.segnalazioni) + (select count(*) from public.timbri) into n;
  esito := esito || case when n = 0 then 'OK     ' else 'ERRORE ' end || '13) voti e timbri visibili senza account = ' || n || ' (atteso 0)' || E'\n';
  select count(*) into n from public.voti_punto(p);
  esito := esito || case when n > 0 then 'OK     ' else 'ERRORE ' end || '14) i conteggi si leggono anche senza account' || E'\n';
  execute 'reset role';

  raise exception E'RISULTATO DELLA PROVA (tutto annullato, nulla e'' stato salvato):\n%', esito;
end;
$$;
