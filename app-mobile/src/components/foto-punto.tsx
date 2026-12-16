import { Image } from 'expo-image';
import { useState } from 'react';
import { ActivityIndicator, Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Pulsante } from '@/components/pulsante';
import { testoBlocco, useBlocco } from '@/hooks/use-blocco';
import { useFoto } from '@/hooks/use-foto';
import { useSessione } from '@/hooks/use-sessione';
import { supabase } from '@/lib/supabase';
import { caricaFoto, controllaArea, eliminaFoto, MAX_FOTO_PER_PUNTO, RAGGIO_AREA_M, scattaFoto, urlFoto, type Foto } from '@/lib/foto';
import { Palette, Raggio } from '@/constants/theme';

const MOTIVI_FOTO = [
  { valore: 'non_e_il_punto', etichetta: 'Non è questo punto' },
  { valore: 'persone_riconoscibili', etichetta: 'Persone riconoscibili' },
  { valore: 'inappropriata', etichetta: 'Inappropriata' },
];

// Foto del punto: miniature in fila, tocco per ingrandire, pulsanti per aggiungerne (solo se collegato).
export function FotoPunto({ puntoId, lat, lon }: { puntoId: string; lat: number; lon: number }) {
  const { sessione } = useSessione();
  const { foto, ricarica } = useFoto(puntoId, true);
  const { fino: bloccoFino } = useBlocco(sessione?.user.id ?? null);
  const [inCorso, setInCorso] = useState(false);
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [aperta, setAperta] = useState<Foto | null>(null);
  const [segnalando, setSegnalando] = useState(false);
  const [esitoSegnalazione, setEsitoSegnalazione] = useState<string | null>(null);

  async function aggiungi() {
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
    const errore = await caricaFoto(puntoId, scelta);
    setInCorso(false);
    if (errore) setMessaggio(errore);
    else await ricarica();
  }

  function conferma(f: Foto) {
    Alert.alert('Eliminare la foto?', 'Non si può annullare.', [
      { text: 'Annulla', style: 'cancel' },
      {
        text: 'Elimina',
        style: 'destructive',
        onPress: async () => {
          const errore = await eliminaFoto(f);
          setAperta(null);
          if (errore) setMessaggio(errore);
          else await ricarica();
        },
      },
    ]);
  }

  const piene = foto.length >= MAX_FOTO_PER_PUNTO;

  // Segnalazione di una foto: si sceglie il motivo e la riga va nella tabella segnalazioni_foto (database/13).
  async function segnala(f: Foto, motivo: string) {
    setSegnalando(false);
    const { error } = await supabase.from('segnalazioni_foto').insert({ foto_id: f.id, motivo });
    if (!error) setEsitoSegnalazione('Segnalazione inviata agli amministratori. Grazie.');
    else if (error.code === '23505') setEsitoSegnalazione('Hai già segnalato questa foto.');
    else setEsitoSegnalazione(`Non inviata: ${error.message}`);
  }

  return (
    <View style={styles.contenitore}>
      <Text style={styles.titolo}>Foto</Text>
      {foto.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.fila}>
          {foto.map((f) => (
            <Pressable key={f.id} onPress={() => { setSegnalando(false); setEsitoSegnalazione(null); setAperta(f); }}>
              <Image source={{ uri: urlFoto(f.percorso, true) }} style={styles.miniatura} contentFit="cover" />
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <Text style={styles.vuoto}>Nessuna foto per ora.</Text>
      )}

      {sessione && bloccoFino ? (
        <Text style={styles.vuoto}>{testoBlocco(bloccoFino)}</Text>
      ) : sessione ? (
        piene ? (
          <Text style={styles.vuoto}>Questo punto ha già {MAX_FOTO_PER_PUNTO} foto.</Text>
        ) : (
          <Pulsante icona="fotocamera" testo="Scatta una foto" tipo="secondario" onPress={aggiungi} disabled={inCorso} />
        )
      ) : (
        <Text style={styles.vuoto}>Accedi dal Profilo per aggiungere foto.</Text>
      )}
      {inCorso ? <ActivityIndicator /> : null}
      {messaggio ? <Text style={styles.errore}>{messaggio}</Text> : null}
      <Text style={styles.nota}>Si può scattare solo vicino al punto (entro {RAGGIO_AREA_M} m): la tua posizione serve solo a verificarlo e non viene salvata. Fotografa solo il punto d'acqua, senza persone riconoscibili.</Text>

      <Modal visible={!!aperta} transparent animationType="fade" onRequestClose={() => setAperta(null)}>
        <View style={styles.sfondo}>
          {aperta ? <Image source={{ uri: urlFoto(aperta.percorso) }} style={styles.grande} contentFit="contain" /> : null}
          <View style={styles.azioni}>
            <Pulsante style={styles.meta} testo="Chiudi" tipo="secondario" onPress={() => setAperta(null)} />
            {aperta && sessione?.user.id && aperta.autore === sessione.user.id ? (
              <Pulsante style={styles.meta} testo="Elimina" tipo="pericolo" onPress={() => conferma(aperta)} />
            ) : null}
          </View>
          {aperta && sessione?.user.id && aperta.autore !== sessione.user.id ? (
            <View style={styles.segnala}>
              {segnalando ? (
                <View style={styles.motivi}>
                  {MOTIVI_FOTO.map((m) => (
                    <Pressable key={m.valore} style={styles.motivo} onPress={() => segnala(aperta, m.valore)}>
                      <Text style={styles.testoMotivo}>{m.etichetta}</Text>
                    </Pressable>
                  ))}
                </View>
              ) : (
                <Pressable onPress={() => setSegnalando(true)}>
                  <Text style={styles.linkSegnala}>Segnala questa foto</Text>
                </Pressable>
              )}
              {esitoSegnalazione ? <Text style={styles.esitoSegnalazione}>{esitoSegnalazione}</Text> : null}
            </View>
          ) : null}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenitore: { gap: 8, marginTop: 8 },
  titolo: { fontSize: 15, fontWeight: '700', color: Palette.secondario },
  fila: { gap: 8 },
  miniatura: { width: 90, height: 90, borderRadius: Raggio.medio, backgroundColor: Palette.fotoVuota },
  vuoto: { fontSize: 13, color: Palette.testoTenue },
  meta: { flex: 1 },
  errore: { fontSize: 14, color: Palette.pericoloTesto },
  nota: { fontSize: 13, color: Palette.testoTenue },
  sfondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.92)', justifyContent: 'center', padding: 16, gap: 16 },
  grande: { width: '100%', height: '75%' },
  azioni: { flexDirection: 'row', gap: 8 },
  segnala: { gap: 8, alignItems: 'center' },
  motivi: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  motivo: { borderWidth: 1, borderColor: Palette.superficie, borderRadius: Raggio.grande, paddingVertical: 6, paddingHorizontal: 12 },
  testoMotivo: { color: Palette.superficie, fontSize: 13 },
  linkSegnala: { color: Palette.superficie, fontSize: 14, textDecorationLine: 'underline' },
  esitoSegnalazione: { color: Palette.superficie, fontSize: 13 },
});
