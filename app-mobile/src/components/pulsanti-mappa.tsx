import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Palette, Raggio } from '@/constants/theme';

type Props = {
  satellite: boolean;
  rilievo: boolean;
  sentieri: boolean;
  onSatellite: () => void;
  onRilievo: () => void;
  onSentieri: () => void;
};

function Tasto({ etichetta, attivo, onPress, children }: { etichetta: string; attivo: boolean; onPress: () => void; children: ReactNode }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.tasto, attivo && styles.attivo, pressed && styles.premuto]}
      onPress={onPress}
      accessibilityRole="switch"
      accessibilityState={{ checked: attivo }}
      accessibilityLabel={etichetta}>
      {children}
    </Pressable>
  );
}

// Pulsanti sotto i tasti dello zoom: foto satellitari, rilievo 3D (montagne e edifici in prospettiva) e sentieri ufficiali.
// Sono indipendenti: per esempio si possono vedere i sentieri sopra il satellite.
export function PulsantiMappa({ satellite, rilievo, sentieri, onSatellite, onRilievo, onSentieri }: Props) {
  const colore = (attivo: boolean) => (attivo ? Palette.superficie : Palette.secondario);
  return (
    <View style={styles.colonna} pointerEvents="box-none">
      <Tasto etichetta="Satellite" attivo={satellite} onPress={onSatellite}>
        <Icona nome="satellite" dimensione={22} colore={colore(satellite)} />
      </Tasto>
      <Tasto etichetta="Rilievo 3D" attivo={rilievo} onPress={onRilievo}>
        <Text style={[styles.testo, { color: colore(rilievo) }]}>3D</Text>
      </Tasto>
      <Tasto etichetta="Sentieri" attivo={sentieri} onPress={onSentieri}>
        <Icona nome="sentieri" dimensione={22} colore={colore(sentieri)} />
      </Tasto>
    </View>
  );
}

const styles = StyleSheet.create({
  colonna: { position: 'absolute', top: 128, right: 10, gap: 8 },
  tasto: {
    width: 44,
    height: 44,
    borderRadius: Raggio.medio,
    backgroundColor: Palette.superficie,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 4,
  },
  attivo: { backgroundColor: Palette.secondario },
  premuto: { opacity: 0.7 },
  testo: { fontSize: 15, fontWeight: '700' },
});
