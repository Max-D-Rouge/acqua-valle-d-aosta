import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Palette, Raggio, Spacing } from '@/constants/theme';

type Props = {
  titolo: string;
  // Distanza dal bordo basso dello schermo (per stare sopra la barra delle schede).
  bottom: number;
  // Se c'è, in alto a destra compare la X. Senza, la scheda si chiude toccando la mappa.
  onChiudi?: () => void;
  children: ReactNode;
};

// Riquadro bianco in basso sulla mappa, uguale per punti, luoghi, sentieri, avvisi e percorsi.
export function Scheda({ titolo, bottom, onChiudi, children }: Props) {
  return (
    <View style={[styles.scheda, { bottom }]}>
      <View style={styles.testata}>
        <Text style={styles.titolo}>{titolo}</Text>
        {onChiudi ? (
          <Pressable style={styles.chiudi} onPress={onChiudi} hitSlop={10} accessibilityRole="button" accessibilityLabel="Chiudi">
            <Icona nome="chiudi" dimensione={18} colore={Palette.testo} />
          </Pressable>
        ) : null}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  scheda: {
    position: 'absolute',
    left: Spacing.three,
    right: Spacing.three,
    backgroundColor: Palette.superficie,
    borderRadius: Raggio.grande,
    padding: Spacing.three,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
  testata: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.two },
  titolo: { flex: 1, fontSize: 18, fontWeight: '700', color: Palette.secondario },
  chiudi: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
});
