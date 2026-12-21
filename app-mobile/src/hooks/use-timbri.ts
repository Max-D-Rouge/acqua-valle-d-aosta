import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { leggiTimbri, type Timbro } from '@/lib/timbri';

// Timbri dell'utente, riletti ogni volta che si apre la scheda Profilo. null = non ancora arrivati o errore.
export function useTimbri(utente: string | null) {
  const [timbri, setTimbri] = useState<Timbro[] | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!utente) {
        setTimbri(null);
        return;
      }
      let attivo = true;
      leggiTimbri(utente).then((t) => {
        if (attivo) setTimbri(t);
      });
      return () => {
        attivo = false;
      };
    }, [utente])
  );

  return timbri;
}
