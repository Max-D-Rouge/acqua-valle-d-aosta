import { useCallback, useEffect, useState } from 'react';

import type { Foto } from '@/lib/foto';
import { supabase } from '@/lib/supabase';

// Elenco delle foto di un punto, dalla più recente.
export function useFoto(puntoId: string) {
  const [foto, setFoto] = useState<Foto[]>([]);

  const ricarica = useCallback(async () => {
    // '*' e non l'elenco delle colonne: così funziona anche prima di eseguire database/16, che aggiunge "cambiamento".
    const { data } = await supabase.from('foto_punti').select('*').eq('punto_id', puntoId).order('creato_il', { ascending: false });
    setFoto((data as Foto[] | null) ?? []);
  }, [puntoId]);

  useEffect(() => {
    ricarica();
  }, [ricarica]);

  return { foto, ricarica };
}
