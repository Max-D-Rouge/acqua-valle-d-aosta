import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Pulsante } from '@/components/pulsante';
import { Palette, Raggio, Spacing } from '@/constants/theme';
import { TIPI_AVVISO, type TipoAvviso } from '@/data/avvisi';
import { supabase } from '@/lib/supabase';

type Props = {
  visibile: boolean;
  // Posizione scelta toccando la mappa.
  posizione: { lat: number; lon: number } | null;
  // Nome del punto d'acqua o del sentiero su cui si mette l'avviso; null = posizione libera sulla mappa.
  nomePunto: string | null;
  onChiudi: () => void;
  onSalvato: () => void;
};

// Modulo rapido per un avviso: si sceglie il tipo, la nota è facoltativa. L'avviso dura 48 ore (database/10_avvisi.sql).
export function FormAvviso({ visibile, posizione, nomePunto, onChiudi, onSalvato }: Props) {
  const [tipo, setTipo] = useState<TipoAvviso>('sentiero_chiuso');
  const [nota, setNota] = useState('');
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [occupato, setOccupato] = useState(false);

  function chiudi() {
    setMessaggio(null);
    onChiudi();
  }

  async function salva() {
    if (!posizione) return;
    setOccupato(true);
    setMessaggio(null);
    // "autore" e "scade_il" non si mandano: li compila il database.
    const { error } = await supabase.from('avvisi').insert({ tipo, nota: nota.trim() || null, lat: posizione.lat, lon: posizione.lon });
    setOccupato(false);
    if (error) {
      setMessaggio(`Non è stato salvato: ${error.message}`);
      return;
    }
    setNota('');
    setTipo('sentiero_chiuso');
    onSalvato();
  }

  return (
    <Modal visible={visibile} animationType="slide" transparent onRequestClose={chiudi}>
      <KeyboardAvoidingView style={styles.sfondo} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.foglio}>
          <Text style={styles.titolo}>Nuovo avviso</Text>
          {nomePunto ? <Text style={styles.nota}>Su: {nomePunto}</Text> : null}
          <Text style={styles.nota}>Resta visibile sulla mappa per 48 ore.</Text>
          <View style={styles.riga}>
            {TIPI_AVVISO.map((t) => (
              <Pressable key={t.valore} style={[styles.scelta, tipo === t.valore && styles.sceltaAttiva]} onPress={() => setTipo(t.valore)}>
                <Text style={[styles.testoScelta, tipo === t.valore && styles.testoSceltaAttiva]}>{t.etichetta}</Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            style={styles.campo}
            placeholder="Nota (facoltativa)"
            placeholderTextColor={Palette.testoSfumato}
            maxLength={200}
            value={nota}
            onChangeText={setNota}
          />
          {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
          <Pulsante testo={occupato ? 'Salvo...' : 'Pubblica avviso'} onPress={salva} disabled={occupato} />
          <Pulsante testo="Annulla" tipo="secondario" onPress={chiudi} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sfondo: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  foglio: { backgroundColor: Palette.sfondo, borderTopLeftRadius: Raggio.grande, borderTopRightRadius: Raggio.grande, padding: Spacing.four, gap: Spacing.two },
  titolo: { fontSize: 22, fontWeight: '700', color: Palette.secondario },
  nota: { fontSize: 14, color: Palette.testo },
  riga: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  scelta: { borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, paddingVertical: 10, paddingHorizontal: 14, backgroundColor: Palette.superficie },
  sceltaAttiva: { backgroundColor: Palette.secondario, borderColor: Palette.secondario },
  testoScelta: { fontSize: 15, color: Palette.secondario },
  testoSceltaAttiva: { color: Palette.superficie },
  campo: { borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, padding: Spacing.three, fontSize: 16, backgroundColor: Palette.superficie, color: Palette.secondario },
  messaggio: { backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: Spacing.two, color: Palette.avvisoTesto },
});
