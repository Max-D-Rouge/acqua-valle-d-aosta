-- PROVA delle foto aggiornate (database/16). Si esegue nel SQL Editor di Supabase, DOPO il file 16.
-- Crea utenti, un punto e foto FINTI, controlla i risultati e alla fine ANNULLA TUTTO
-- (termina volutamente con un errore): non resta nulla nel database.
-- Il risultato si legge nel messaggio di errore "RISULTATO DELLA PROVA".
do $$
declare
  a uuid := gen_random_uuid();   -- autore delle prime foto
  u uuid := gen_random_uuid();   -- chi manda la foto aggiornata
  p uuid;
  esito text := '';
  n int;
begin
  insert into auth.users (id, email) select x, x::text || '@prova.invalid' from unnest(array[a, u]) as x;
  insert into public.punti (nome, tipo, lat, lon, potabile) values ('Punto di prova', 'fontana', 45.737, 7.32, 'non_verificato') returning id into p;
  -- 4 foto normali già presenti, di ieri l'altro
  insert into public.foto_punti (punto_id, autore, percorso, creato_il)
    select p, a, a::text || '/prova' || i || '.jpg', now() - interval '2 days' from generate_series(1, 4) i;

  execute 'set local role authenticated';
  perform set_config('request.jwt.claim.sub', u::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub', u::text, 'role', 'authenticated')::text, true);

  begin
    insert into public.foto_punti (punto_id, percorso, creato_il) values (p, u::text || '/futuro.jpg', now() + interval '1 year');
    esito := esito || 'ERRORE 1) accettata una foto con la data falsa' || E'\n';
  exception when insufficient_privilege then esito := esito || 'OK     1) data falsa rifiutata' || E'\n'; end;

  begin
    insert into public.foto_punti (punto_id, percorso) values (p, u::text || '/quinta.jpg');
    esito := esito || 'OK     2) quinta foto normale accettata' || E'\n';
  exception when others then esito := esito || 'ERRORE 2) ' || sqlerrm || E'\n'; end;

  begin
    insert into public.foto_punti (punto_id, percorso) values (p, u::text || '/sesta.jpg');
    esito := esito || 'ERRORE 3) sesta foto normale accettata' || E'\n';
  exception when insufficient_privilege then esito := esito || 'OK     3) sesta foto normale rifiutata' || E'\n'; end;

  begin
    insert into public.foto_punti (punto_id, percorso, cambiamento) values (p, u::text || '/nuova.jpg', 'rifatta');
    esito := esito || 'OK     4) foto aggiornata accettata anche con 5 foto' || E'\n';
  exception when others then esito := esito || 'ERRORE 4) ' || sqlerrm || E'\n'; end;

  begin
    insert into public.foto_punti (punto_id, percorso, cambiamento) values (p, u::text || '/nuova2.jpg', 'altro');
    esito := esito || 'ERRORE 5) seconda foto aggiornata nello stesso giorno accettata' || E'\n';
  exception when insufficient_privilege then esito := esito || 'OK     5) seconda foto aggiornata nello stesso giorno rifiutata' || E'\n'; end;

  -- 15 foto in tutto: un altro utente non può aggiungerne
  execute 'reset role';
  insert into public.foto_punti (punto_id, autore, percorso, cambiamento, creato_il)
    select p, a, a::text || '/altre' || i || '.jpg', 'altro', now() - interval '2 days' from generate_series(1, 9) i;
  execute 'set local role authenticated';
  perform set_config('request.jwt.claim.sub', a::text, true);
  perform set_config('request.jwt.claims', json_build_object('sub', a::text, 'role', 'authenticated')::text, true);
  begin
    insert into public.foto_punti (punto_id, percorso, cambiamento) values (p, a::text || '/sedicesima.jpg', 'rifatta');
    esito := esito || 'ERRORE 6) sedicesima foto accettata' || E'\n';
  exception when insufficient_privilege then esito := esito || 'OK     6) sedicesima foto rifiutata' || E'\n'; end;
  execute 'reset role';

  begin
    insert into public.foto_punti (punto_id, autore, percorso, cambiamento) values (p, a, a::text || '/valore.jpg', 'inventato');
    esito := esito || 'ERRORE 7) valore di cambiamento inventato accettato' || E'\n';
  exception when check_violation then esito := esito || 'OK     7) valore di cambiamento inventato rifiutato' || E'\n'; end;

  select count(*) into n from public.foto_punti where punto_id = p;
  esito := esito || case when n = 15 then 'OK     ' else 'ERRORE ' end || '8) foto in tutto = ' || n || ' (atteso 15, nessuna cancellata)' || E'\n';

  raise exception E'RISULTATO DELLA PROVA (tutto annullato, nulla e'' stato salvato):\n%', esito;
end;
$$;
