// Passaporto delle fontane: si ottiene un timbro andando sul posto e scattando una foto (database/19_timbri.sql).
// Le foto dei timbri stanno in un contenitore PRIVATO: le vede solo chi le ha scattate.
import { controllaArea, leggiByte, riduci, scattaFoto } from '@/lib/foto';
import { supabase } from '@/lib/supabase';

const BUCKET = 'timbri';
// Foto piccola: nel passaporto si vede in un cerchio, e lo spazio gratuito è poco.
const LATO_FOTO = 400;
// Gli indirizzi delle foto private scadono: un'ora basta per sfogliare il passaporto.
const DURATA_URL_S = 3600;

// foto = indirizzo temporaneo; null se non si riesce a leggerla.
export type Timbro = { puntoId: string; giorno: string; nome: string; comune: string | null; foto: string | null };

const percorsoFoto = (utente: string, puntoId: string) => `${utente}/${puntoId}.jpg`;

// "2026-12-17" -> "17 dic 2026". Si leggono i numeri uno a uno: new Date('2026-12-17') può cambiare giorno con il fuso orario.
export function dataTimbro(giorno: string): string {
  const [anno, mese, g] = giorno.split('-').map(Number);
  return new Date(anno, mese - 1, g).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Controlla la posizione, apre la fotocamera, carica la foto e salva il timbro.
// Restituisce null se ok, 'annullato' se l'utente chiude la fotocamera, altrimenti il messaggio da mostrare.
export async function timbra(utente: string, punto: { id: string; lat: number; lon: number }): Promise<string | null> {
  const fuoriArea = await controllaArea(punto.lat, punto.lon, 'timbrare');
  if (fuoriArea) return fuoriArea;
  const scatto = await scattaFoto();
  if (!scatto) return 'annullato';
  if ('errore' in scatto) return scatto.errore;

  const percorso = percorsoFoto(utente, punto.id);
  const deposito = supabase.storage.from(BUCKET);
  try {
    const byte = await leggiByte(await riduci(scatto, LATO_FOTO, 0.7));
    // Il nome del file è fisso: se un tentativo precedente si è interrotto a metà, si toglie la foto rimasta.
    await deposito.remove([percorso]);
    const { error } = await deposito.upload(percorso, byte, { contentType: 'image/jpeg', upsert: false });
    if (error) throw error;
  } catch {
    return 'Non sono riuscito a caricare la foto. Controlla la connessione e riprova.';
  }

  // Il database accetta il timbro solo se trova la foto.
  const { error } = await supabase.from('timbri').insert({ punto_id: punto.id });
  if (!error) return null;
  console.log('[timbri] non salvato:', error.code, error.message);
  if (error.code === '23505') return 'Hai già il timbro di questa fontana.';
  await deposito.remove([percorso]);
  return 'Non sono riuscito a salvare il timbro. Riprova.';
}

// Giorno del timbro di un punto (null se non c'è ancora), oppure un errore se non si riesce a leggerlo.
export async function leggiTimbro(utente: string, puntoId: string): Promise<{ giorno: string | null } | { errore: string }> {
  const { data, error } = await supabase.from('timbri').select('giorno').eq('utente', utente).eq('punto_id', puntoId).maybeSingle();
  if (error) {
    console.log('[timbri] non letto:', error.code, error.message);
    // PGRST205 / 42P01 = la tabella non esiste: su Supabase manca database/19_timbri.sql.
    const manca = error.code === 'PGRST205' || error.code === '42P01';
    return { errore: manca ? 'Timbri non ancora attivi: manca la tabella nel database.' : 'Non riesco a leggere i tuoi timbri. Controlla la connessione.' };
  }
  return { giorno: data?.giorno ?? null };
}

// Tutti i timbri dell'utente, dal più vecchio (come in un passaporto vero). null se non si riesce a leggerli.
export async function leggiTimbri(utente: string): Promise<Timbro[] | null> {
  const { data, error } = await supabase
    .from('timbri')
    .select('punto_id, giorno, punti(nome, comune)')
    .eq('utente', utente)
    .order('giorno')
    .order('punto_id');
  if (error) return null;
  const righe = data as unknown as { punto_id: string; giorno: string; punti: { nome: string; comune: string | null } | null }[];
  if (righe.length === 0) return [];

  const percorsi = righe.map((r) => percorsoFoto(utente, r.punto_id));
  const { data: indirizzi } = await supabase.storage.from(BUCKET).createSignedUrls(percorsi, DURATA_URL_S);
  return righe.map((r, i) => ({
    puntoId: r.punto_id,
    giorno: r.giorno,
    nome: r.punti?.nome ?? "Punto d'acqua",
    comune: r.punti?.comune ?? null,
    foto: indirizzi?.find((x) => x.path === percorsi[i])?.signedUrl || null,
  }));
}

// Cancella tutte le foto dei timbri: si usa prima di eliminare l'account, perché il database da solo non può toglierle.
// Restituisce true se non ne resta nessuna.
export async function eliminaFotoTimbri(utente: string): Promise<boolean> {
  const deposito = supabase.storage.from(BUCKET);
  // L'elenco arriva a blocchi di 100: si ripete finché la cartella è vuota.
  for (let giro = 0; giro < 100; giro++) {
    const { data, error } = await deposito.list(utente, { limit: 100 });
    if (error) return false;
    if (data.length === 0) return true;
    const tolte = await deposito.remove(data.map((f) => `${utente}/${f.name}`));
    if (tolte.error || tolte.data.length === 0) return false;
  }
  return false;
}
