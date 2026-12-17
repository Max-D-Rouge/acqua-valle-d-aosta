import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Palette, Raggio, Spacing } from '@/constants/theme';

// Titolo da toccare per mostrare o nascondere il contenuto. Parte chiusa; ogni tendina è indipendente dalle altre.
export function Tendina({ titolo, children }: { titolo: string; children: ReactNode }) {
  const [aperta, setAperta] = useState(false);
  return (
    <View style={styles.riquadro}>
      <Pressable
        style={({ pressed }) => [styles.testata, pressed && styles.premuta]}
        onPress={() => setAperta(!aperta)}
        accessibilityRole="button"
        accessibilityState={{ expanded: aperta }}>
        <Text style={styles.titolo}>{titolo}</Text>
        <Icona nome={aperta ? 'riduci' : 'apri'} dimensione={18} />
      </Pressable>
      {aperta ? <View style={styles.contenuto}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  riquadro: { backgroundColor: Palette.superficie, borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, overflow: 'hidden' },
  testata: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: Spacing.two, paddingVertical: 12, paddingHorizontal: Spacing.three },
  premuta: { opacity: 0.6 },
  titolo: { flex: 1, fontSize: 17, fontWeight: '600', color: Palette.secondario },
  contenuto: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.three, gap: Spacing.two },
});
