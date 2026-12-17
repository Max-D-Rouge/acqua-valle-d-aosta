import { useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icona, type NomeIcona } from '@/components/icona';
import { BottomTabInset, Palette, Raggio } from '@/constants/theme';

export type Azione = {
  chiave: string;
  etichetta: string;
  icona: NomeIcona;
  colore: string; // sfondo della goccia
  coloreIcona: string;
  onPress: () => void;
};

const RAGGIO = 160; // distanza delle azioni dal pallino principale (grande abbastanza perché le etichette non si sovrappongano)
const DIM_PRINCIPALE = 60;
const DIM_AZIONE = 48;

// Pallino a forma di goccia in basso a sinistra: toccato apre le azioni "a ventaglio" (da su a destra).
// Il quadrato con tre angoli molto arrotondati e uno acuto, ruotato di 45°, diventa una goccia con la punta in alto.
export function MenuVentaglio({ azioni }: { azioni: Azione[] }) {
  const [aperto, setAperto] = useState(false);
  const progresso = useRef(new Animated.Value(0)).current;

  function imposta(apri: boolean) {
    setAperto(apri);
    Animated.spring(progresso, {
      toValue: apri ? 1 : 0,
      useNativeDriver: true,
      friction: 7,
      tension: 80,
    }).start();
  }

  const n = azioni.length;

  return (
    <>
      {aperto && (
        <Pressable style={StyleSheet.absoluteFill} onPress={() => imposta(false)}>
          <Animated.View style={[styles.velo, { opacity: progresso }]} />
        </Pressable>
      )}

      <View style={styles.ancora} pointerEvents="box-none">
        {azioni.map((a, i) => {
          // Angolo: da 90° (in alto) a 0° (a destra), distribuiti in modo uniforme.
          const gradi = n === 1 ? 45 : 90 - (i * 90) / (n - 1);
          const rad = (gradi * Math.PI) / 180;
          const dx = RAGGIO * Math.cos(rad);
          const dy = -RAGGIO * Math.sin(rad);
          return (
            <Animated.View
              key={a.chiave}
              pointerEvents={aperto ? 'auto' : 'none'}
              style={[
                styles.azione,
                {
                  opacity: progresso,
                  transform: [
                    { translateX: progresso.interpolate({ inputRange: [0, 1], outputRange: [0, dx] }) },
                    { translateY: progresso.interpolate({ inputRange: [0, 1], outputRange: [0, dy] }) },
                    { scale: progresso },
                  ],
                },
              ]}>
              <Pressable
                onPress={() => {
                  imposta(false);
                  a.onPress();
                }}
                accessibilityRole="button"
                accessibilityLabel={a.etichetta}
                style={[styles.gocciaAzione, { backgroundColor: a.colore }]}>
                <View style={styles.dritto}>
                  <Icona nome={a.icona} dimensione={22} colore={a.coloreIcona} />
                </View>
              </Pressable>
              <Text style={styles.etichetta}>{a.etichetta}</Text>
            </Animated.View>
          );
        })}

        <Pressable onPress={() => imposta(!aperto)} accessibilityRole="button" accessibilityLabel={aperto ? 'Chiudi il menu' : 'Apri il menu'} style={styles.goccia}>
          <View style={styles.dritto}>
            <Icona nome={aperto ? 'chiudi' : 'altro'} dimensione={24} />
          </View>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  velo: { flex: 1, backgroundColor: 'rgba(11,31,51,0.35)' },
  // Punto di riferimento: il centro del pallino principale.
  ancora: {
    position: 'absolute',
    left: 24,
    bottom: BottomTabInset + 64,
    width: DIM_PRINCIPALE,
    height: DIM_PRINCIPALE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goccia: {
    width: DIM_PRINCIPALE,
    height: DIM_PRINCIPALE,
    backgroundColor: Palette.accento,
    borderTopLeftRadius: 6,
    borderTopRightRadius: DIM_PRINCIPALE / 2,
    borderBottomLeftRadius: DIM_PRINCIPALE / 2,
    borderBottomRightRadius: DIM_PRINCIPALE / 2,
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Palette.secondario,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 8,
  },
  // L'icona va controruotata, altrimenti seguirebbe la rotazione della goccia.
  dritto: { transform: [{ rotate: '-45deg' }] },
  azione: { position: 'absolute', width: 96, alignItems: 'center', gap: 6 },
  gocciaAzione: {
    width: DIM_AZIONE,
    height: DIM_AZIONE,
    borderTopLeftRadius: 5,
    borderTopRightRadius: DIM_AZIONE / 2,
    borderBottomLeftRadius: DIM_AZIONE / 2,
    borderBottomRightRadius: DIM_AZIONE / 2,
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Palette.superficie,
  },
  etichetta: {
    color: Palette.superficie,
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: Palette.secondario,
    borderRadius: Raggio.piccolo,
    paddingHorizontal: 8,
    paddingVertical: 3,
    overflow: 'hidden',
  },
});
