import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { Icona, type NomeIcona } from '@/components/icona';
import { Palette, Raggio } from '@/constants/theme';

type Props = {
  testo: string;
  icona?: NomeIcona;
  // principale = l'azione più importante della schermata (una sola); secondario = le altre; pericolo = interrompe o elimina.
  tipo?: 'principale' | 'secondario' | 'pericolo';
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

// Pulsante unico per tutta l'app.
export function Pulsante({ testo, icona, tipo = 'principale', onPress, disabled = false, style }: Props) {
  const colore = tipo === 'secondario' ? Palette.secondario : Palette.superficie;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [styles.pulsante, styles[tipo], pressed && styles.premuto, disabled && styles.spento, style]}
      onPress={onPress}
      disabled={disabled}>
      {icona ? <Icona nome={icona} colore={colore} /> : null}
      <Text style={[styles.testo, { color: colore }]}>{testo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pulsante: { minHeight: 46, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: Raggio.medio, borderWidth: 1, paddingVertical: 10, paddingHorizontal: 16 },
  principale: { backgroundColor: Palette.accento, borderColor: Palette.accento },
  secondario: { backgroundColor: Palette.superficie, borderColor: Palette.bordo },
  pericolo: { backgroundColor: Palette.pericolo, borderColor: Palette.pericolo },
  premuto: { opacity: 0.7 },
  spento: { opacity: 0.45 },
  testo: { fontSize: 16, fontWeight: '600', flexShrink: 1 },
});
