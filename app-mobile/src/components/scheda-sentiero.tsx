import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Palette, Spacing } from '@/constants/theme';
import { formattaDistanza, formattaDurata } from '@/lib/percorso';
import { leggiSentiero } from '@/lib/sentieri';

type Props = {
  // Sentieri che passano dove si è toccato, dal più vicino al dito.
  numeri: number[];
  // Quello mostrato ed evidenziato sulla mappa.
  attivo: number;
  onCambia: (numero: number) => void;
  bottom: number;
  onPercorso: () => void;
  onChiudi: () => void;
};

const DIFFICOLTA: Record<string, string> = { T: 'Turistico', E: 'Escursionistico', EE: 'Escursionisti esperti', EEA: 'Esperti con attrezzatura' };

// Scheda di un sentiero ufficiale toccato sulla mappa.
export function SchedaSentiero({ numeri, attivo, onCambia, bottom, onPercorso, onChiudi }: Props) {
  const s = leggiSentiero(attivo);
  if (!s) return null;
  return (
    <View style={[styles.scheda, { bottom }]}>
      {numeri.length > 1 ? (
        <View style={styles.riga}>
          {numeri.map((n) => (
            <Pressable key={n} style={[styles.scelta, n === attivo && styles.sceltaAttiva]} onPress={() => onCambia(n)}>
              <Text style={[styles.testoScelta, n === attivo && styles.testoSceltaAttiva]} numberOfLines={1}>
                {leggiSentiero(n)?.segnavia ?? leggiSentiero(n)?.nome}
              </Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <Text style={styles.nome}>{s.nome}</Text>
      <Text style={styles.testo}>
        {s.segnavia ? `Segnavia ${s.segnavia} · ` : ''}
        {s.difficolta ? `${s.difficolta} - ${DIFFICOLTA[s.difficolta] ?? ''}` : 'Difficoltà non indicata'}
      </Text>
      <Text style={styles.testo}>
        Lunghezza {formattaDistanza(s.lunghezzaM)}
        {s.quotaPartenza && s.quotaArrivo ? ` · da ${s.quotaPartenza} a ${s.quotaArrivo} m di quota` : ''}
      </Text>
      {s.minutiAndata && s.minutiRitorno ? (
        <Text style={styles.testo}>
          Andata circa {formattaDurata(s.minutiAndata * 60)} · ritorno circa {formattaDurata(s.minutiRitorno * 60)}
        </Text>
      ) : null}
      {s.periodo ? <Text style={styles.testo}>Periodo consigliato: {s.periodo.toLowerCase()}</Text> : null}
      <Text style={styles.nota}>Dati della Regione Valle d'Aosta. Il sentiero può essere danneggiato o chiuso: controlla prima di partire.</Text>
      <Pressable style={styles.pulsante} onPress={onPercorso}>
        <Text style={styles.testoPulsante}>🚶 Portami qui a piedi</Text>
      </Pressable>
      <Pressable onPress={onChiudi}>
        <Text style={styles.chiudi}>Chiudi</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  scheda: {
    position: 'absolute',
    left: Spacing.three,
    right: Spacing.three,
    backgroundColor: Palette.superficie,
    borderRadius: 16,
    borderLeftWidth: 6,
    borderLeftColor: '#facc15',
    padding: Spacing.three,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 6,
  },
  riga: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  scelta: { borderWidth: 1, borderColor: Palette.secondario, borderRadius: 14, paddingVertical: 4, paddingHorizontal: 10, maxWidth: '100%' },
  sceltaAttiva: { backgroundColor: Palette.secondario },
  testoScelta: { fontSize: 13, color: Palette.secondario },
  testoSceltaAttiva: { color: Palette.superficie, fontWeight: '600' },
  nome: { fontSize: 18, fontWeight: '700', color: Palette.secondario },
  testo: { fontSize: 14, color: Palette.testo },
  nota: { fontSize: 12, color: Palette.testoTenue },
  pulsante: { backgroundColor: Palette.accento, borderRadius: 12, paddingVertical: 10, alignItems: 'center', marginTop: 4 },
  testoPulsante: { color: Palette.superficie, fontSize: 15, fontWeight: '700' },
  chiudi: { color: Palette.pericolo, textAlign: 'center', fontSize: 14, textDecorationLine: 'underline', marginTop: 4 },
});
