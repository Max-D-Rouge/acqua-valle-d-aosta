import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Pulsante } from '@/components/pulsante';
import { Palette, Raggio } from '@/constants/theme';
import { useSessione } from '@/hooks/use-sessione';
import { CAMBIAMENTI, eliminaFoto, MAX_FOTO_PER_PUNTO, urlFoto, type Foto } from '@/lib/foto';
import { supabase } from '@/lib/supabase';

const MOTIVI_FOTO = [
  { valore: 'non_e_il_punto', etichetta: 'Non è questo punto' },
  { valore: 'persone_riconoscibili', etichetta: 'Persone riconoscibili' },
  { valore: 'inappropriata', etichetta: 'Inappropriata' },
];

const etichettaCambiamento = (f: Foto) => CAMBIAMENTI.find((c) => c.valore === f.cambiamento)?.etichetta;

function data(f: Foto, mese: 'long' | 'short') {
  return new Date(f.creato_il).toLocaleDateString('it-IT', { day: mese === 'long' ? 'numeric' : undefined, month: mese, year: 'numeric' });
}

// Foto del punto in fila, dalla più recente. Si vedono le ultime 5; le precedenti si aprono con un tocco.
// Toccando una foto si ingrandisce, e da lì si può eliminare (se è propria) o segnalare.
export function FilaFoto({ foto, ricarica }: { foto: Foto[]; ricarica: () => Promise<void> }) {
  const { sessione } = useSessione();
  const [tutte, setTutte] = useState(false);
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [aperta, setAperta] = useState<Foto | null>(null);
  const [segnalando, setSegnalando] = useState(false);
  const [esitoSegnalazione, setEsitoSegnalazione] = useState<string | null>(null);

  function apri(f: Foto) {
    setSegnalando(false);
    setEsitoSegnalazione(null);
    setMessaggio(null);
    setAperta(f);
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

  // Segnalazione di una foto: si sceglie il motivo e la riga va nella tabella segnalazioni_foto (database/13).
  async function segnala(f: Foto, motivo: string) {
    setSegnalando(false);
    const { error } = await supabase.from('segnalazioni_foto').insert({ foto_id: f.id, motivo });
    if (!error) setEsitoSegnalazione('Segnalazione inviata agli amministratori. Grazie.');
    else if (error.code === '23505') setEsitoSegnalazione('Hai già segnalato questa foto.');
    else setEsitoSegnalazione(`Non inviata: ${error.message}`);
  }

  if (foto.length === 0) return messaggio ? <Text style={styles.errore}>{messaggio}</Text> : null;
  const precedenti = foto.length - MAX_FOTO_PER_PUNTO;
  const mostrate = tutte ? foto : foto.slice(0, MAX_FOTO_PER_PUNTO);
  const utente = sessione?.user.id;

  return (
    <View style={styles.contenitore}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.fila}>
        {mostrate.map((f) => (
          <Pressable
            key={f.id}
            style={styles.elemento}
            onPress={() => apri(f)}
            accessibilityRole="imagebutton"
            accessibilityLabel={`Foto del ${data(f, 'long')}${f.cambiamento ? `, ${etichettaCambiamento(f)}` : ''}`}>
            <Image source={{ uri: urlFoto(f.percorso, true) }} style={styles.miniatura} contentFit="cover" />
            <Text style={styles.didascalia} numberOfLines={1}>{data(f, 'short')}</Text>
            {f.cambiamento ? <Text style={styles.cambiamento} numberOfLines={1}>{etichettaCambiamento(f)}</Text> : null}
          </Pressable>
        ))}
      </ScrollView>
      {precedenti > 0 ? (
        <Pressable onPress={() => setTutte(!tutte)} hitSlop={8} accessibilityRole="button">
          <Text style={styles.link}>{tutte ? 'Mostra solo le più recenti' : precedenti === 1 ? 'Mostra anche la foto precedente' : `Mostra anche le ${precedenti} foto precedenti`}</Text>
        </Pressable>
      ) : null}
      {messaggio ? <Text style={styles.errore}>{messaggio}</Text> : null}

      <Modal visible={!!aperta} transparent animationType="fade" onRequestClose={() => setAperta(null)}>
        <View style={styles.sfondo}>
          {aperta ? (
            <>
              <Image source={{ uri: urlFoto(aperta.percorso) }} style={styles.grande} contentFit="contain" />
              <Text style={styles.testoChiaro}>
                Foto del {data(aperta, 'long')}
                {aperta.cambiamento ? `. Segnala un cambiamento: ${etichettaCambiamento(aperta)?.toLowerCase()}` : ''}
              </Text>
              <View style={styles.azioni}>
                <Pulsante style={styles.meta} testo="Chiudi" tipo="secondario" onPress={() => setAperta(null)} />
                {utente && aperta.autore === utente ? <Pulsante style={styles.meta} testo="Elimina" tipo="pericolo" onPress={() => conferma(aperta)} /> : null}
              </View>
              {utente && aperta.autore !== utente ? (
                <View style={styles.segnala}>
                  {segnalando ? (
                    <View style={styles.motivi}>
                      {MOTIVI_FOTO.map((m) => (
                        <Pressable key={m.valore} style={styles.motivo} onPress={() => segnala(aperta, m.valore)}>
                          <Text style={styles.testoChiaro}>{m.etichetta}</Text>
                        </Pressable>
                      ))}
                    </View>
                  ) : (
                    <Pressable onPress={() => setSegnalando(true)} hitSlop={8}>
                      <Text style={[styles.testoChiaro, styles.sottolineato]}>Segnala questa foto</Text>
                    </Pressable>
                  )}
                  {esitoSegnalazione ? <Text style={styles.testoChiaro}>{esitoSegnalazione}</Text> : null}
                </View>
              ) : null}
            </>
          ) : null}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenitore: { gap: 6 },
  fila: { gap: 8 },
  elemento: { width: 90 },
  miniatura: { width: 90, height: 90, borderRadius: Raggio.medio, backgroundColor: Palette.fotoVuota },
  didascalia: { fontSize: 12, color: Palette.testoTenue, marginTop: 4 },
  cambiamento: { fontSize: 12, fontWeight: '600', color: Palette.avviso },
  link: { fontSize: 14, color: Palette.testo, textDecorationLine: 'underline' },
  errore: { fontSize: 14, color: Palette.pericoloTesto },
  sfondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.92)', justifyContent: 'center', padding: 16, gap: 16 },
  grande: { width: '100%', height: '70%' },
  azioni: { flexDirection: 'row', gap: 8 },
  meta: { flex: 1 },
  segnala: { gap: 8, alignItems: 'center' },
  motivi: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  motivo: { borderWidth: 1, borderColor: Palette.superficie, borderRadius: Raggio.medio, paddingVertical: 10, paddingHorizontal: 12 },
  testoChiaro: { color: Palette.superficie, fontSize: 14, textAlign: 'center' },
  sottolineato: { textDecorationLine: 'underline' },
});
