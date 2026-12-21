import { Image } from 'expo-image';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Palette, Raggio, Spacing } from '@/constants/theme';
import { dataTimbro, type Timbro } from '@/lib/timbri';

type Props = {
  visibile: boolean;
  nomeUtente: string;
  timbri: Timbro[];
  onChiudi: () => void;
};

const PER_PAGINA = 4;
// Ogni timbro è un po' storto, come se fosse messo a mano. L'angolo dipende dal posto nella pagina, così non cambia mai.
const ANGOLI = ['-7deg', '5deg', '4deg', '-5deg'];

// Divide i timbri in pagine. Resta sempre almeno un posto vuoto: è il prossimo timbro da conquistare.
function inPagine(timbri: Timbro[]): (Timbro | null)[][] {
  const quante = Math.floor(timbri.length / PER_PAGINA) + 1;
  return Array.from({ length: quante }, (_, p) =>
    Array.from({ length: PER_PAGINA }, (_, i) => timbri[p * PER_PAGINA + i] ?? null)
  );
}

// Il libretto dei timbri: copertina e poi pagine da 4, da sfogliare con il dito.
export function Passaporto({ visibile, nomeUtente, timbri, onChiudi }: Props) {
  const { width } = useWindowDimensions();
  const [pagina, setPagina] = useState(0);
  const pagine = inPagine(timbri);
  const conteggio = timbri.length === 1 ? '1 timbro' : `${timbri.length} timbri`;

  function chiudi() {
    setPagina(0);
    onChiudi();
  }

  return (
    <Modal visible={visibile} animationType="slide" onRequestClose={chiudi}>
      <View style={styles.sfondo}>
        <View style={styles.testata}>
          <Text style={styles.titolo}>Il mio passaporto</Text>
          <Pressable style={styles.chiudi} onPress={chiudi} hitSlop={10} accessibilityRole="button" accessibilityLabel="Chiudi il passaporto">
            <Icona nome="chiudi" dimensione={22} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => setPagina(Math.round(e.nativeEvent.contentOffset.x / width))}>
          <View style={[styles.spazio, { width }]}>
            <View style={[styles.foglio, styles.copertina]}>
              <Icona nome="goccia" dimensione={72} colore={Palette.accento} />
              <Text style={styles.titoloCopertina}>Passaporto delle fontane</Text>
              <Text style={styles.sottotitoloCopertina}>Valle d'Aosta</Text>
              <Text style={styles.nomeCopertina}>{nomeUtente}</Text>
              <Text style={styles.sottotitoloCopertina}>{conteggio}</Text>
            </View>
          </View>

          {pagine.map((posti, p) => (
            <View key={p} style={[styles.spazio, { width }]}>
              <ScrollView style={styles.foglio} contentContainerStyle={styles.griglia}>
                {posti.map((t, i) =>
                  t ? (
                    <View key={t.puntoId} style={styles.posto} accessible accessibilityLabel={`Timbro: ${t.nome}, ${dataTimbro(t.giorno)}`}>
                      <View style={[styles.timbro, { transform: [{ rotate: ANGOLI[i] }] }]}>
                        {t.foto ? (
                          // L'indirizzo cambia ogni volta: cacheKey evita di riscaricare la stessa foto.
                          <Image source={{ uri: t.foto, cacheKey: `timbro-${t.puntoId}-${t.giorno}` }} style={styles.foto} contentFit="cover" />
                        ) : (
                          <Icona nome="goccia" dimensione={40} colore={Palette.accento} />
                        )}
                      </View>
                      <Text style={styles.nome} numberOfLines={2}>{t.nome}</Text>
                      {t.comune ? <Text style={styles.dettaglio} numberOfLines={1}>{t.comune}</Text> : null}
                      <Text style={styles.dettaglio}>{dataTimbro(t.giorno)}</Text>
                    </View>
                  ) : (
                    <View key={`vuoto-${i}`} style={styles.posto} accessible accessibilityLabel="Posto vuoto">
                      <View style={[styles.timbro, styles.vuoto]} />
                    </View>
                  )
                )}
              </ScrollView>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.piede}>{pagina === 0 ? 'Scorri per sfogliare' : `Pagina ${pagina} di ${pagine.length}`}</Text>
        <Text style={styles.nota}>
          Per un timbro vai a una fontana, aprila sulla mappa e tocca "Timbra con una foto". Timbri e foto li vedi solo tu.
        </Text>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sfondo: { flex: 1, backgroundColor: Palette.sfondo, paddingTop: Spacing.six, paddingBottom: Spacing.four },
  testata: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.four, paddingBottom: Spacing.three },
  titolo: { fontSize: 24, fontWeight: '700', color: Palette.secondario },
  chiudi: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  spazio: { paddingHorizontal: Spacing.four },
  foglio: { flex: 1, backgroundColor: Palette.superficie, borderRadius: Raggio.grande, borderWidth: 1, borderColor: Palette.bordo },
  copertina: { backgroundColor: Palette.secondario, borderColor: Palette.secondario, alignItems: 'center', justifyContent: 'center', gap: Spacing.three, padding: Spacing.four },
  titoloCopertina: { fontSize: 26, fontWeight: '700', color: Palette.superficie, textAlign: 'center' },
  sottotitoloCopertina: { fontSize: 16, color: Palette.cielo },
  nomeCopertina: { fontSize: 18, fontWeight: '600', color: Palette.superficie, marginTop: Spacing.four },
  griglia: { flexGrow: 1, flexDirection: 'row', flexWrap: 'wrap', alignContent: 'space-evenly', paddingVertical: Spacing.three },
  posto: { width: '50%', alignItems: 'center', paddingHorizontal: Spacing.two, paddingVertical: Spacing.two, gap: 2 },
  timbro: { width: 116, height: 116, borderRadius: 58, borderWidth: 4, borderColor: Palette.accento, backgroundColor: Palette.fotoVuota, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: 6 },
  vuoto: { borderWidth: 2, borderStyle: 'dashed', borderColor: Palette.bordo, backgroundColor: 'transparent' },
  foto: { width: '100%', height: '100%' },
  nome: { fontSize: 14, fontWeight: '700', color: Palette.secondario, textAlign: 'center' },
  dettaglio: { fontSize: 13, color: Palette.testo, textAlign: 'center' },
  piede: { fontSize: 14, color: Palette.testo, textAlign: 'center', marginTop: Spacing.three },
  nota: { fontSize: 13, color: Palette.testoTenue, textAlign: 'center', marginTop: Spacing.two, paddingHorizontal: Spacing.four },
});
