import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import type { Conteggi } from '@/lib/traguardi';
import { supabase } from '@/lib/supabase';

// Conta i punti aggiunti e le fontane verificate dall'utente. null finché non sono arrivati (o se c'è un errore).
// Si rilegge ogni volta che si apre la scheda Profilo: intanto l'utente può aver aggiunto o verificato qualcosa.
export function useTraguardi(utente: string | null) {
  const [conteggi, setConteggi] = useState<Conteggi | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!utente) {
        setConteggi(null);
        return;
      }
      let attivo = true;
      Promise.all([
        supabase.from('punti').select('id', { count: 'exact', head: true }).eq('autore', utente),
        supabase.from('segnalazioni').select('punto_id').eq('autore', utente),
      ]).then(([punti, voti]) => {
        if (!attivo) return;
        if (punti.error || voti.error) {
          setConteggi(null);
          return;
        }
        // Più risposte sulla stessa fontana valgono una verifica sola.
        const fontane = new Set((voti.data as { punto_id: string }[]).map((v) => v.punto_id));
        setConteggi({ punti: punti.count ?? 0, verifiche: fontane.size });
      });
      return () => {
        attivo = false;
      };
    }, [utente])
  );

  return conteggi;
}
