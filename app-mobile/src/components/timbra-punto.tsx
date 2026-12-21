import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Pulsante } from '@/components/pulsante';
import { Palette } from '@/constants/theme';
import { useSessione } from '@/hooks/use-sessione';
import { dataTimbro, leggiTimbro, timbra } from '@/lib/timbri';

// Nella scheda del punto: il pulsante per prendere il timbro, oppure la data se c'è già.
export function TimbraPunto({ puntoId, lat, lon }: { puntoId: string; lat: number; lon: number }) {
  const { sessione, caricamento } = useSessione();
  const utente = sessione?.user.id ?? null;
  // null = si sta ancora leggendo.
  const [stato, setStato] = useState<{ giorno: string | null } | { errore: string } | null>(null);
  const [inCorso, setInCorso] = useState(false);
  const [messaggio, setMessaggio] = useState<string | null>(null);

  useEffect(() => {
    let attivo = true;
    setStato(null);
    if (utente) leggiTimbro(utente, puntoId).then((s) => { if (attivo) setStato(s); });
    return () => {
      attivo = false;
    };
  }, [utente, puntoId]);

  async function premi() {
    if (!utente) return;
    setMessaggio(null);
    setInCorso(true);
    const esito = await timbra(utente, { id: puntoId, lat, lon });
    if (!esito) setStato(await leggiTimbro(utente, puntoId));
    else if (esito !== 'annullato') setMessaggio(esito);
    setInCorso(false);
  }

  if (caricamento) return null;
  // Il pulsante non sparisce mai senza spiegazioni: si dice sempre perché non si può timbrare.
  if (!utente) return <Text style={styles.messaggio}>Accedi dal Profilo per timbrare questa fontana.</Text>;
  if (!stato) return null;
  if ('errore' in stato) return <Text style={styles.messaggio}>{stato.errore}</Text>;
  if (stato.giorno) {
    return (
      <View style={styles.fatto}>
        <Icona nome="timbro" dimensione={18} colore={Palette.ok} />
        <Text style={styles.testoFatto}>Nel tuo passaporto dal {dataTimbro(stato.giorno)}</Text>
      </View>
    );
  }
  return (
    <View style={styles.box}>
      <Pulsante icona="timbro" testo={inCorso ? 'Un momento...' : 'Timbra con una foto'} tipo="secondario" onPress={premi} disabled={inCorso} />
      {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 6 },
  fatto: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 36 },
  testoFatto: { fontSize: 14, color: Palette.okTesto },
  messaggio: { fontSize: 13, color: Palette.testo },
});
