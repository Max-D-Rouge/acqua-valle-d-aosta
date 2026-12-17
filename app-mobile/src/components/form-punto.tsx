import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Pulsante } from '@/components/pulsante';
import { Palette, Raggio, Spacing } from '@/constants/theme';
import type { Potabilita, TipoPunto } from '@/data/punti';
import { caricaFile, collegaFoto, controllaArea, MAX_FOTO_PER_PUNTO, RAGGIO_AREA_M, scartaFile, scattaFoto, type FileCaricati, type FotoScelta } from '@/lib/foto';
import { cercaLuogo } from '@/lib/luogo';
import { supabase } from '@/lib/supabase';

type Props = {
  visibile: boolean;
  // Posizione scelta toccando la mappa.
  posizione: { lat: number; lon: number } | null;
  onChiudi: () => void;
  // Chiamata dopo che il punto è stato salvato.
  // Con un testo se il punto è stato salvato ma qualcosa non è andato (es. la foto): l'app lo mostra dopo la chiusura.
  onSalvato: (avviso?: string) => void;
};

type Scelta<T extends string> = { valore: T; etichetta: string }[];

const TIPI: Scelta<TipoPunto> = [
  { valore: 'fontana', etichetta: 'Fontana' },
  { valore: 'fontanella', etichetta: 'Fontanella' },
  { valore: 'sorgente', etichetta: 'Sorgente' },
  { valore: 'punto_struttura', etichetta: 'In una struttura' },
  { valore: 'altro', etichetta: 'Altro' },
];
const POTABILITA: Scelta<Potabilita> = [
  { valore: 'potabile', etichetta: 'Potabile' },
  { valore: 'non_potabile', etichetta: 'Non potabile' },
  { valore: 'non_verificato', etichetta: 'Non so' },
];
type Stato = 'funzionante' | 'non_funzionante' | 'non_verificato';
const STATI: Scelta<Stato> = [
  { valore: 'funzionante', etichetta: 'Funziona' },
  { valore: 'non_funzionante', etichetta: 'Non funziona' },
  { valore: 'non_verificato', etichetta: 'Non so' },
];
type SiNo = 'si' | 'no' | 'non_so';
const SI_NO: Scelta<SiNo> = [
  { valore: 'si', etichetta: 'Sì' },
  { valore: 'no', etichetta: 'No' },
  { valore: 'non_so', etichetta: 'Non so' },
];
type Accesso = 'strada' | 'sentiero' | 'entrambi' | 'non_so';
const ACCESSI: Scelta<Accesso> = [
  { valore: 'strada', etichetta: 'Su strada' },
  { valore: 'sentiero', etichetta: 'Su sentiero' },
  { valore: 'entrambi', etichetta: 'Strada e sentiero' },
  { valore: 'non_so', etichetta: 'Non so' },
];
type Stagione = 'tutto_anno' | 'stagionale' | 'non_so';
const STAGIONI: Scelta<Stagione> = [
  { valore: 'tutto_anno', etichetta: 'Tutto l\'anno' },
  { valore: 'stagionale', etichetta: 'Stagionale' },
  { valore: 'non_so', etichetta: 'Non so' },
];

// Riga di bottoni tra cui scegliere (una sola scelta).
function Scegli<T extends string>({ etichetta, opzioni, valore, onCambia }: { etichetta: string; opzioni: Scelta<T>; valore: T; onCambia: (v: T) => void }) {
  return (
    <>
      <Text style={styles.etichetta}>{etichetta}</Text>
      <View style={styles.riga}>
        {opzioni.map((o) => (
          <Pressable key={o.valore} style={[styles.scelta, valore === o.valore && styles.sceltaAttiva]} onPress={() => onCambia(o.valore)}>
            <Text style={[styles.testoScelta, valore === o.valore && styles.testoSceltaAttiva]}>{o.etichetta}</Text>
          </Pressable>
        ))}
      </View>
    </>
  );
}

// Modulo per aggiungere un punto d'acqua. Obbligatori posizione (toccata sulla mappa), tipo e una foto scattata sul posto:
// tutto il resto ha un valore predefinito "non so" (docs/01_PROGETTO.md, §5.1).
export function FormPunto({ visibile, posizione, onChiudi, onSalvato }: Props) {
  const [nome, setNome] = useState('');
  const [comune, setComune] = useState('');
  const [frazione, setFrazione] = useState('');
  const [cercando, setCercando] = useState(false);
  const [tipo, setTipo] = useState<TipoPunto>('fontana');
  const [potabile, setPotabile] = useState<Potabilita>('non_verificato');
  const [stato, setStato] = useState<Stato>('non_verificato');
  const [bottiglia, setBottiglia] = useState<SiNo>('non_so');
  const [accesso, setAccesso] = useState<Accesso>('non_so');
  const [carrozzina, setCarrozzina] = useState<SiNo>('non_so');
  const [stagionalita, setStagionalita] = useState<Stagione>('non_so');
  const [notaStagione, setNotaStagione] = useState('');
  const [descrizione, setDescrizione] = useState('');
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [occupato, setOccupato] = useState(false);
  // Almeno una foto è obbligatoria (fino a 5): si scatta con la fotocamera, solo se si è nell'area del punto.
  const [foto, setFoto] = useState<FotoScelta[]>([]);
  const [controlloFoto, setControlloFoto] = useState(false);

  // Quando si apre il modulo, comune e frazione si compilano da soli dalle coordinate (si possono sempre correggere).
  useEffect(() => {
    if (!visibile || !posizione) return;
    let annullato = false;
    setCercando(true);
    cercaLuogo(posizione.lat, posizione.lon).then((luogo) => {
      if (annullato) return;
      if (luogo) {
        // Non si sovrascrive quello che l'utente ha già scritto.
        setComune((c) => c || luogo.comune);
        setFrazione((f) => f || luogo.frazione);
      }
      setCercando(false);
    });
    return () => {
      annullato = true;
    };
  }, [visibile, posizione]);

  function chiudi() {
    setMessaggio(null);
    setFoto([]);
    onChiudi();
  }

  async function scatta() {
    if (!posizione) return;
    setMessaggio(null);
    setControlloFoto(true);
    const fuoriArea = await controllaArea(posizione.lat, posizione.lon);
    setControlloFoto(false);
    if (fuoriArea) {
      setMessaggio(fuoriArea);
      return;
    }
    const scelta = await scattaFoto();
    if (!scelta) return;
    if ('errore' in scelta) setMessaggio(scelta.errore);
    else setFoto((prima) => [...prima, scelta]);
  }

  async function salva() {
    setMessaggio(null);
    if (!posizione) {
      setMessaggio('Manca la posizione: chiudi e tocca la mappa.');
      return;
    }
    if (foto.length === 0) {
      setMessaggio('Almeno una foto è obbligatoria: scatta una foto del punto d\'acqua.');
      return;
    }
    setOccupato(true);

    // 1) Si caricano le foto (il punto non ha ancora un identificativo, quindi le colleghiamo dopo).
    const caricati: FileCaricati[] = [];
    for (const f of foto) {
      const file = await caricaFile(f);
      if ('errore' in file) {
        for (const c of caricati) await scartaFile(c);
        setOccupato(false);
        setMessaggio(file.errore);
        return;
      }
      caricati.push(file);
    }

    // 2) Si salva il punto. "autore" non si manda: lo compila il database con l'utente collegato.
    const { data: nuovo, error } = await supabase.from('punti').insert({
      // Il nome nel database è obbligatorio: se vuoto usiamo il tipo (es. "Fontana").
      nome: nome.trim() || (TIPI.find((t) => t.valore === tipo)?.etichetta ?? 'Punto d\'acqua'),
      comune: comune.trim() || null,
      frazione: frazione.trim() || null,
      tipo,
      lat: posizione.lat,
      lon: posizione.lon,
      potabile,
      stato,
      bottiglia,
      accesso,
      carrozzina,
      stagionalita,
      stagionalita_nota: notaStagione.trim() || null,
      descrizione: descrizione.trim() || null,
    }).select('id').single();

    if (error || !nuovo) {
      // Punto non salvato: togliamo anche le foto appena caricate.
      for (const c of caricati) await scartaFile(c);
      setOccupato(false);
      setMessaggio(`Non è stato salvato: ${error?.message ?? 'errore sconosciuto'}`);
      return;
    }

    // 3) Si collegano le foto al punto, dall'ultima alla prima: così la prima scattata è la più recente e apre la fila.
    let nonSalvate = 0;
    let erroreFoto = '';
    for (const c of [...caricati].reverse()) {
      const errore = await collegaFoto(nuovo.id, c);
      if (!errore) continue;
      await scartaFile(c);
      nonSalvate++;
      erroreFoto = errore;
    }
    setOccupato(false);
    // Caso raro: il punto c'è ma manca qualche foto. Lo diciamo dopo la chiusura: si aggiunge dalla scheda del punto.
    const avviso = nonSalvate > 0 ? `Il punto è stato salvato, ma ${nonSalvate} foto su ${caricati.length} no. ${erroreFoto} Puoi aggiungerle dalla scheda del punto.` : undefined;
    setFoto([]);
    setNome('');
    setComune('');
    setFrazione('');
    setDescrizione('');
    setNotaStagione('');
    setTipo('fontana');
    setPotabile('non_verificato');
    setStato('non_verificato');
    setBottiglia('non_so');
    setAccesso('non_so');
    setCarrozzina('non_so');
    setStagionalita('non_so');
    onSalvato(avviso);
  }

  return (
    <Modal visible={visibile} animationType="slide" onRequestClose={chiudi}>
      <KeyboardAvoidingView style={styles.sfondo} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.contenuto} keyboardShouldPersistTaps="handled">
          <Text style={styles.titolo}>Nuovo punto d'acqua</Text>
          {posizione ? (
            <Text style={styles.nota}>
              Posizione scelta: {posizione.lat.toFixed(5)}, {posizione.lon.toFixed(5)}
            </Text>
          ) : null}

          <Scegli etichetta="Tipo *" opzioni={TIPI} valore={tipo} onCambia={setTipo} />

          <Text style={styles.etichetta}>Nome (facoltativo)</Text>
          <TextInput style={styles.campo} placeholder="Es. Fontana della piazza" placeholderTextColor={Palette.testoSfumato} maxLength={80} value={nome} onChangeText={setNome} />

          <Text style={styles.nota}>
            {cercando ? 'Cerco comune e frazione...' : 'Comune e frazione sono letti da OpenStreetMap: correggili se sono sbagliati.'}
          </Text>
          <Text style={styles.etichetta}>Comune (facoltativo)</Text>
          <TextInput style={styles.campo} placeholder="Es. Châtillon" placeholderTextColor={Palette.testoSfumato} maxLength={80} value={comune} onChangeText={setComune} />
          <Text style={styles.etichetta}>Frazione (facoltativa)</Text>
          <TextInput style={styles.campo} placeholder="Es. Panorama" placeholderTextColor={Palette.testoSfumato} maxLength={80} value={frazione} onChangeText={setFrazione} />

          <Scegli etichetta="L'acqua è potabile?" opzioni={POTABILITA} valore={potabile} onCambia={setPotabile} />
          <Scegli etichetta="Funziona?" opzioni={STATI} valore={stato} onCambia={setStato} />
          <Scegli etichetta="Si può riempire una bottiglia?" opzioni={SI_NO} valore={bottiglia} onCambia={setBottiglia} />
          <Scegli etichetta="Come si raggiunge?" opzioni={ACCESSI} valore={accesso} onCambia={setAccesso} />
          <Scegli etichetta="Accessibile in carrozzina?" opzioni={SI_NO} valore={carrozzina} onCambia={setCarrozzina} />
          <Scegli etichetta="Stagionalità" opzioni={STAGIONI} valore={stagionalita} onCambia={setStagionalita} />
          {stagionalita === 'stagionale' ? (
            <TextInput style={styles.campo} placeholder="Es. aperta da giugno a settembre" placeholderTextColor={Palette.testoSfumato} maxLength={200} value={notaStagione} onChangeText={setNotaStagione} />
          ) : null}

          <Text style={styles.etichetta}>Foto del punto * (da 1 a {MAX_FOTO_PER_PUNTO})</Text>
          {foto.length > 0 ? (
            <View style={styles.riga}>
              {foto.map((f, i) => (
                <View key={f.uri}>
                  <Image source={{ uri: f.uri }} style={styles.anteprima} contentFit="cover" />
                  <Pressable style={styles.togli} onPress={() => setFoto(foto.filter((x) => x !== f))} disabled={occupato} hitSlop={8} accessibilityRole="button" accessibilityLabel={`Togli la foto ${i + 1}`}>
                    <Icona nome="chiudi" dimensione={16} colore={Palette.superficie} />
                  </Pressable>
                </View>
              ))}
            </View>
          ) : null}
          {foto.length < MAX_FOTO_PER_PUNTO ? (
            <Pulsante icona="fotocamera" testo={foto.length === 0 ? 'Scatta la foto' : "Scatta un'altra foto"} tipo="secondario" onPress={scatta} disabled={controlloFoto || occupato} />
          ) : null}
          {controlloFoto ? <ActivityIndicator /> : null}
          <Text style={styles.nota}>
            Almeno una foto è obbligatoria. Vanno scattate sul posto (entro {RAGGIO_AREA_M} m dal punto scelto): la posizione serve solo a verificarlo e non viene salvata.
          </Text>

          <Text style={styles.etichetta}>Descrizione (facoltativa)</Text>
          <TextInput
            style={[styles.campo, styles.campoLungo]}
            placeholder="Come raggiungerla, note utili"
            placeholderTextColor={Palette.testoSfumato}
            multiline
            maxLength={500}
            value={descrizione}
            onChangeText={setDescrizione}
          />

          {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}

          <Pulsante style={styles.salva} testo={occupato ? 'Salvo...' : 'Salva punto'} onPress={salva} disabled={occupato} />
          <Pulsante testo="Annulla" tipo="secondario" onPress={chiudi} disabled={occupato} />
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sfondo: { flex: 1, backgroundColor: Palette.sfondo },
  contenuto: { padding: Spacing.four, paddingTop: 60, paddingBottom: 80, gap: Spacing.two },
  titolo: { fontSize: 24, fontWeight: '700', color: Palette.secondario },
  nota: { fontSize: 14, color: Palette.testo, marginBottom: Spacing.two },
  etichetta: { fontSize: 15, fontWeight: '600', color: Palette.secondario, marginTop: Spacing.two },
  campo: { borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, padding: Spacing.three, fontSize: 16, backgroundColor: Palette.superficie, color: Palette.secondario },
  campoLungo: { minHeight: 80, textAlignVertical: 'top' },
  riga: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  scelta: { borderWidth: 1, borderColor: Palette.bordo, borderRadius: Raggio.medio, paddingVertical: 10, paddingHorizontal: 14, backgroundColor: Palette.superficie },
  sceltaAttiva: { backgroundColor: Palette.secondario, borderColor: Palette.secondario },
  testoScelta: { color: Palette.secondario, fontSize: 15 },
  testoSceltaAttiva: { color: Palette.superficie },
  messaggio: { backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: Spacing.two, color: Palette.avvisoTesto, marginTop: Spacing.two },
  salva: { marginTop: Spacing.three },
  togli: { position: 'absolute', top: 4, right: 4, width: 28, height: 28, borderRadius: Raggio.piccolo, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  anteprima: { width: 100, height: 100, borderRadius: Raggio.medio, backgroundColor: Palette.fotoVuota },
});
