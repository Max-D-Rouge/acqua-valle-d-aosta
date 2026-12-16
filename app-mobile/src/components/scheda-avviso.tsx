import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Scheda } from '@/components/scheda';
import { Palette } from '@/constants/theme';
import { TIPI_AVVISO, type Avviso } from '@/data/avvisi';
import { useSessione } from '@/hooks/use-sessione';
import { supabase } from '@/lib/supabase';

type Props = {
  avviso: Avviso;
  bottom: number;
  // Chiamata dopo aver rimosso l'avviso.
  onRimosso: () => void;
};

// Scheda di un avviso: tipo, nota e quanto manca alla scadenza. Chi lo ha creato può rimuoverlo.
export function SchedaAvviso({ avviso, bottom, onRimosso }: Props) {
  const { sessione } = useSessione();
  const [errore, setErrore] = useState<string | null>(null);
  const etichetta = TIPI_AVVISO.find((t) => t.valore === avviso.tipo)?.etichetta ?? 'Avviso';
  const ore = Math.max(1, Math.round((new Date(avviso.scade_il).getTime() - Date.now()) / 3600000));
  const mio = !!sessione && sessione.user.id === avviso.autore;

  async function rimuovi() {
    const { error } = await supabase.from('avvisi').delete().eq('id', avviso.id);
    if (error) setErrore(error.message);
    else onRimosso();
  }

  return (
    <Scheda titolo={etichetta} bottom={bottom}>
      <View style={styles.badge}>
        <Icona nome="attenzione" dimensione={16} colore={Palette.avviso} />
        <Text style={styles.testoBadge}>Avviso di un utente</Text>
      </View>
      {avviso.nota ? <Text style={styles.nota}>{avviso.nota}</Text> : null}
      <Text style={styles.scadenza}>Visibile ancora per circa {ore} {ore === 1 ? 'ora' : 'ore'}. Non è stato controllato.</Text>
      {mio ? (
        <Pressable onPress={rimuovi}>
          <Text style={styles.rimuovi}>Rimuovi avviso</Text>
        </Pressable>
      ) : null}
      {errore ? <Text style={styles.scadenza}>{errore}</Text> : null}
    </Scheda>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  testoBadge: { fontSize: 14, color: Palette.avviso },
  nota: { fontSize: 15, color: Palette.testo },
  scadenza: { fontSize: 13, color: Palette.testoTenue },
  rimuovi: { fontSize: 14, color: Palette.pericolo, textDecorationLine: 'underline' },
});
