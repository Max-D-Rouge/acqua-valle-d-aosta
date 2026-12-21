import { StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Palette, Raggio, Spacing } from '@/constants/theme';
import { TRAGUARDI, type Conteggi } from '@/lib/traguardi';

// Elenco dei traguardi nel Profilo: quelli raggiunti hanno la spunta, gli altri una barra con quanto manca.
export function Traguardi({ conteggi }: { conteggi: Conteggi }) {
  return (
    <View style={styles.box}>
      {TRAGUARDI.map((t) => {
        const fatti = Math.min(conteggi[t.conta], t.soglia);
        const raggiunto = fatti >= t.soglia;
        return (
          <View
            key={t.id}
            style={styles.riga}
            accessible
            accessibilityLabel={`${t.nome}. ${t.descrizione}. ${raggiunto ? 'Raggiunto' : `${fatti} su ${t.soglia}`}`}>
            <View style={[styles.medaglia, raggiunto && styles.medagliaPiena]}>
              <Icona nome={t.icona} dimensione={22} colore={raggiunto ? Palette.secondario : Palette.testoSfumato} />
            </View>
            <View style={styles.testi}>
              <Text style={styles.nome}>{t.nome}</Text>
              <Text style={styles.descrizione}>{t.descrizione}</Text>
              {raggiunto ? null : (
                <View style={styles.avanzamento}>
                  <View style={styles.barra}>
                    <View style={[styles.pieno, { width: `${(fatti / t.soglia) * 100}%` }]} />
                  </View>
                  <Text style={styles.numeri}>{fatti} su {t.soglia}</Text>
                </View>
              )}
            </View>
            {raggiunto ? <Icona nome="si" dimensione={20} colore={Palette.ok} /> : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: Palette.superficie, borderRadius: Raggio.grande, borderWidth: 1, borderColor: Palette.bordo, paddingHorizontal: Spacing.three },
  riga: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  medaglia: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: Palette.sfondo, borderWidth: 1, borderColor: Palette.bordo },
  medagliaPiena: { backgroundColor: Palette.accento, borderColor: Palette.accento },
  testi: { flex: 1, gap: 2 },
  nome: { fontSize: 16, fontWeight: '700', color: Palette.secondario },
  descrizione: { fontSize: 14, color: Palette.testo },
  avanzamento: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  barra: { flex: 1, height: 6, borderRadius: 3, backgroundColor: Palette.fotoVuota, overflow: 'hidden' },
  pieno: { height: 6, borderRadius: 3, backgroundColor: Palette.accento },
  numeri: { fontSize: 13, color: Palette.testoTenue },
});
