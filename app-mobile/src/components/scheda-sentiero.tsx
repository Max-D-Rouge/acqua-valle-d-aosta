import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Pulsante } from '@/components/pulsante';
import { Scheda } from '@/components/scheda';
import { Palette, Raggio } from '@/constants/theme';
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
    <Scheda titolo={s.nome} bottom={bottom} onChiudi={onChiudi}>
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
      <Text style={styles.testo}>
        {s.segnavia ? `Segnavia ${s.segnavia}, ` : ''}
        {s.difficolta ? `difficoltà ${s.difficolta} (${(DIFFICOLTA[s.difficolta] ?? '').toLowerCase()})` : 'difficoltà non indicata'}
      </Text>
      <Text style={styles.testo}>
        Lunghezza {formattaDistanza(s.lunghezzaM)}
        {s.quotaPartenza && s.quotaArrivo ? `, da ${s.quotaPartenza} a ${s.quotaArrivo} m di quota` : ''}
      </Text>
      {s.minutiAndata && s.minutiRitorno ? (
        <Text style={styles.testo}>
          Andata circa {formattaDurata(s.minutiAndata * 60)}, ritorno circa {formattaDurata(s.minutiRitorno * 60)}
        </Text>
      ) : null}
      {s.periodo ? <Text style={styles.testo}>Periodo consigliato: {s.periodo.toLowerCase()}</Text> : null}
      <Text style={styles.nota}>Dati della Regione Valle d'Aosta. Il sentiero può essere danneggiato o chiuso: controlla prima di partire.</Text>
      <Pulsante icona="piedi" testo="Portami qui a piedi" onPress={onPercorso} />
    </Scheda>
  );
}

const styles = StyleSheet.create({
  riga: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  scelta: { borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, paddingVertical: 8, paddingHorizontal: 12, maxWidth: '100%' },
  sceltaAttiva: { backgroundColor: Palette.secondario, borderColor: Palette.secondario },
  testoScelta: { fontSize: 14, color: Palette.secondario },
  testoSceltaAttiva: { color: Palette.superficie, fontWeight: '600' },
  testo: { fontSize: 14, color: Palette.testo },
  nota: { fontSize: 13, color: Palette.testoTenue },
});
