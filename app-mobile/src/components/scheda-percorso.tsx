import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Pulsante } from '@/components/pulsante';
import { Scheda } from '@/components/scheda';
import { Palette, Raggio } from '@/constants/theme';
import { formattaDistanza, formattaDurata, type Percorso } from '@/lib/percorso';

type Props = {
  destinazione: string;
  percorso: Percorso;
  // L'altro percorso tra cui scegliere (se esiste): l'utente può passare dall'uno all'altro.
  alternativa: Percorso | null;
  onScegli: (dati: Percorso, altra: Percorso | null) => void;
  bottom: number;
  onAvvia: () => void;
  onChiudi: () => void;
};

// Scheda del percorso: distanza, tempo stimato, avvisi e il pulsante per avviare la navigazione.
export function SchedaPercorso({ destinazione, percorso, alternativa, onScegli, bottom, onAvvia, onChiudi }: Props) {
  // Avviso forte: molta statale in tutto, o un singolo tratto lungo.
  const forte = percorso.statale >= 1000 || percorso.statalePiuLungo >= 500;
  const coloreAvviso = forte ? Palette.pericoloTesto : Palette.avvisoTesto;
  return (
    <Scheda titolo={`${percorso.mezzo === 'auto' ? 'In auto' : 'A piedi'} verso ${destinazione}`} bottom={bottom} onChiudi={onChiudi}>
      <Text style={styles.riepilogo}>
        {formattaDistanza(percorso.distanzaM)}, circa {formattaDurata(percorso.durataS)}
      </Text>
      {percorso.statale > 50 ? (
        <View style={[styles.riquadro, forte && styles.riquadroForte]}>
          <Icona nome="attenzione" colore={coloreAvviso} />
          <View style={styles.testi}>
            <Text style={[styles.titoloAvviso, { color: coloreAvviso }]}>{forte ? 'Tratto lungo su strada statale' : 'Tratto su strada statale'}</Text>
            <Text style={[styles.avviso, { color: coloreAvviso }]}>
              In tutto {formattaDistanza(percorso.statale)} su statale, il pezzo più lungo senza interruzioni è {formattaDistanza(percorso.statalePiuLungo)}. Può non esserci il marciapiede: attenzione al traffico.
            </Text>
          </View>
        </View>
      ) : percorso.mezzo === 'piedi' ? (
        <Text style={styles.testo}>Nessun tratto importante su strada statale.</Text>
      ) : null}
      {percorso.distanzaFinaleM > 30 ? (
        <View style={styles.riquadro}>
          <Icona nome="attenzione" colore={Palette.avvisoTesto} />
          <Text style={[styles.avviso, styles.testi]}>
            Il percorso finisce a circa {formattaDistanza(percorso.distanzaFinaleM)} in linea d'aria dal punto scelto: oltre non risultano sentieri o strade.
          </Text>
        </View>
      ) : null}
      {alternativa ? (
        <Pressable accessibilityRole="button" style={({ pressed }) => [styles.alternativa, pressed && styles.premuto]} onPress={() => onScegli(alternativa, percorso)}>
          <Text style={styles.titoloAlternativa}>{alternativa.statale < percorso.statale ? 'Torna al percorso che evita la statale' : 'Vedi il percorso più diretto'}</Text>
          <Text style={styles.testo}>
            {formattaDistanza(alternativa.distanzaM)}, circa {formattaDurata(alternativa.durataS)}
            {alternativa.statale > 50 ? `, ${formattaDistanza(alternativa.statale)} su statale` : ', senza statale'}
          </Text>
        </Pressable>
      ) : null}
      <Text style={styles.nota}>Tempo stimato dal servizio: controlla sempre strada, sentiero e condizioni sul posto.</Text>
      <Pulsante testo="Avvia navigazione" onPress={onAvvia} />
    </Scheda>
  );
}

const styles = StyleSheet.create({
  riepilogo: { fontSize: 17, fontWeight: '600', color: Palette.secondario },
  testo: { fontSize: 14, color: Palette.testo },
  riquadro: { flexDirection: 'row', gap: 10, backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: 10 },
  riquadroForte: { backgroundColor: Palette.pericoloSfondo },
  testi: { flex: 1 },
  titoloAvviso: { fontSize: 15, fontWeight: '700' },
  avviso: { fontSize: 14, color: Palette.avvisoTesto },
  alternativa: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: Palette.bordo, paddingVertical: 10, marginVertical: 4 },
  premuto: { opacity: 0.6 },
  titoloAlternativa: { fontSize: 15, fontWeight: '600', color: Palette.posizione },
  nota: { fontSize: 13, color: Palette.testoTenue },
});
