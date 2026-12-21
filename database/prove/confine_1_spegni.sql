-- TEST TEMPORANEO: spegne il controllo del confine per punti e avvisi. Si può rieseguire senza danni.
-- Finché è spento, CHIUNQUE usi l'app può salvare punti fuori dalla Valle d'Aosta (il database è uno solo, anche per Mayo).
-- Per riaccenderlo: confine_2_riaccendi.sql. La funzione dentro_valle_daosta non viene toccata.
begin;
alter table public.punti drop constraint if exists punti_dentro_valle_daosta;
alter table public.avvisi drop constraint if exists avvisi_dentro_valle;
commit;
