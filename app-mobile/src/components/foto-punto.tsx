import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Pulsante } from '@/components/pulsante';
import { Palette, Raggio } from '@/constants/theme';
import { testoBlocco, useBlocco } from '@/hooks/use-blocco';
import { useSessione } from '@/hooks/use-sessione';
import { CAMBIAMENTI, caricaFoto, controllaArea, MAX_FOTO_PER_PUNTO, RAGGIO_AREA_M, scattaFoto, type Cambiamento } from '@/lib/foto';

type Props = {
  puntoId: string;
  lat: number;
  lon: number;
  // Quante foto ha già il punto.
  quante: number;
  ricarica: () => Promise<void>;
};

// Aggiunta di foto a un punto che esiste già: una foto in più (fino a 5), oppure una foto aggiornata se il punto
// è cambiato. Quella aggiornata si può mandare anche quando ci sono già 5 foto (regole in database/16).
export function FotoPunto({ puntoId, lat, lon, quante, ricarica }: Props) {
  const { sessione } = useSessione();
  const { fino: bloccoFino } = useBlocco(sessione?.user.id ?? null);
  const [inCorso, setInCorso] = useState(false);
  const [scegli, setScegli] = useState(false);
  const [messaggio, setMessaggio] = useState<string | null>(null);

  async function aggiungi(cambiamento: Cambiamento | null) {
    setMessaggio(null);
    setInCorso(true);
    // Prima si controlla che l'utente sia nell'area del punto, poi si apre la fotocamera.
    const fuoriArea = await controllaArea(lat, lon);
    setInCorso(false);
    if (fuoriArea) {
      setMessaggio(fuoriArea);
      return;
    }
    const scelta = await scattaFoto();
    if (!scelta) return;
    if ('errore' in scelta) {
      setMessaggio(scelta.errore);
      return;
    }
    setInCorso(true);
    const errore = await caricaFoto(puntoId, scelta, cambiamento);
    setInCorso(false);
    if (errore) {
      setMessaggio(errore);
      return;
    }
    setScegli(false);
    if (cambiamento) setMessaggio('Grazie, la foto aggiornata ora è la prima della fila.');
    await ricarica();
  }

  if (!sessione) return <Text style={styles.testo}>Accedi dal Profilo per aggiungere foto o segnalare che il punto è cambiato.</Text>;
  if (bloccoFino) return <Text style={styles.testo}>{testoBlocco(bloccoFino)}</Text>;

  return (
    <View style={styles.contenitore}>
      {quante < MAX_FOTO_PER_PUNTO ? (
        <Pulsante icona="fotocamera" testo={`Aggiungi una foto (${quante} di ${MAX_FOTO_PER_PUNTO})`} tipo="secondario" onPress={() => aggiungi(null)} disabled={inCorso} />
      ) : null}
      {quante > 0 ? (
        scegli ? (
          <View style={styles.scelte}>
            <Text style={styles.domanda}>Cosa è cambiato? Poi scatti la foto.</Text>
            <View style={styles.riga}>
              {CAMBIAMENTI.map((c) => (
                <Pressable key={c.valore} style={styles.scelta} onPress={() => aggiungi(c.valore)} disabled={inCorso} accessibilityRole="button">
                  <Text style={styles.testoScelta}>{c.etichetta}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable onPress={() => setScegli(false)} hitSlop={8} accessibilityRole="button">
              <Text style={styles.link}>Annulla</Text>
            </Pressable>
          </View>
        ) : (
          <Pulsante testo="È cambiata? Manda una foto aggiornata" tipo="secondario" onPress={() => { setMessaggio(null); setScegli(true); }} disabled={inCorso} />
        )
      ) : null}
      {inCorso ? <ActivityIndicator /> : null}
      {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
      <Text style={styles.nota}>
        Si può scattare solo vicino al punto (entro {RAGGIO_AREA_M} m): la tua posizione serve solo a verificarlo e non viene salvata. Fotografa solo il punto d'acqua, senza persone riconoscibili.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenitore: { gap: 8, marginTop: 10 },
  testo: { fontSize: 14, color: Palette.testo, marginTop: 10 },
  scelte: { gap: 8, paddingVertical: 4 },
  domanda: { fontSize: 15, fontWeight: '600', color: Palette.secondario },
  riga: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  scelta: { borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, paddingVertical: 10, paddingHorizontal: 14, backgroundColor: Palette.superficie },
  testoScelta: { fontSize: 15, color: Palette.secondario },
  link: { fontSize: 14, color: Palette.testo, textDecorationLine: 'underline' },
  messaggio: { fontSize: 14, color: Palette.testo },
  nota: { fontSize: 13, color: Palette.testoTenue },
});
