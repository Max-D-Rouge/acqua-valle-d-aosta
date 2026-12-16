import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Icona } from '@/components/icona';
import { Pulsante } from '@/components/pulsante';
import { Palette, Raggio, Spacing } from '@/constants/theme';
import { useProfilo } from '@/hooks/use-profilo';
import { useSessione } from '@/hooks/use-sessione';
import { supabase } from '@/lib/supabase';

// Età minima per registrarsi (D40). È solo una dichiarazione dell'utente: l'età non viene verificata né salvata.
const ETA_MINIMA = 14;

export default function ProfiloScreen() {
  const { sessione, caricamento } = useSessione();
  const [registrazione, setRegistrazione] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [messaggio, setMessaggio] = useState<string | null>(null);
  const [occupato, setOccupato] = useState(false);
  const { nomeUtente, caricamento: caricamentoProfilo, salva } = useProfilo(sessione?.user.id ?? null);
  const [nuovoNome, setNuovoNome] = useState('');
  const [cambiaNome, setCambiaNome] = useState(false);
  const [dichiaroEta, setDichiaroEta] = useState(false);

  async function invia() {
    setMessaggio(null);
    if (!email.trim() || password.length < 6) {
      setMessaggio('Inserisci un\'email e una password di almeno 6 caratteri.');
      return;
    }
    if (registrazione && !dichiaroEta) {
      setMessaggio(`Per registrarti devi dichiarare di avere almeno ${ETA_MINIMA} anni.`);
      return;
    }
    setOccupato(true);
    if (registrazione) {
      const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
      if (error) setMessaggio(error.message);
      // Se Supabase richiede la conferma via email, non c'è ancora una sessione.
      else if (!data.session) setMessaggio('Registrazione fatta. Controlla la tua email e conferma l\'indirizzo, poi accedi.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) setMessaggio(error.message);
    }
    setOccupato(false);
  }

  async function salvaNome() {
    setMessaggio(null);
    setOccupato(true);
    const errore = await salva(nuovoNome);
    setOccupato(false);
    if (errore) setMessaggio(errore);
    else {
      setCambiaNome(false);
      setNuovoNome('');
    }
  }

  // L'eliminazione è definitiva: si chiede conferma. I punti dell'utente restano sulla mappa, senza il suo nome.
  function eliminaAccount() {
    Alert.alert(
      "Eliminare l'account?",
      'I punti che hai aggiunto restano sulla mappa senza il tuo nome, con l\'avviso "da controllare". Il tuo nome utente e i tuoi voti vengono cancellati. Non si può annullare.',
      [
        { text: 'Annulla', style: 'cancel' },
        {
          text: 'Elimina',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.rpc('elimina_mio_account');
            if (error) setMessaggio(error.message);
            else await supabase.auth.signOut({ scope: 'local' });
          },
        },
      ]
    );
  }

  async function esci() {
    await supabase.auth.signOut();
    setPassword('');
  }

  if (caricamento) {
    return (
      <View style={styles.container}>
        <Text style={styles.testo}>Carico...</Text>
      </View>
    );
  }

  if (sessione) {
    // Primo accesso, o cambio nome: si sceglie il nome utente pubblico.
    if (!caricamentoProfilo && (!nomeUtente || cambiaNome)) {
      return (
        <View style={styles.container}>
          <Text style={styles.titolo}>{nomeUtente ? 'Cambia nome utente' : 'Scegli il tuo nome utente'}</Text>
          <Text style={styles.testo}>
            È il nome che gli altri vedono accanto ai punti che aggiungi. La tua email non viene mai mostrata. Da 3 a 20 caratteri: lettere, numeri e _.
          </Text>
          <TextInput
            style={styles.campo}
            placeholder="Es. fontanaro_92"
            placeholderTextColor={Palette.testoSfumato}
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={20}
            value={nuovoNome}
            onChangeText={setNuovoNome}
          />
          {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
          <Pulsante testo="Salva" onPress={salvaNome} disabled={occupato} />
          {nomeUtente ? (
            <Pressable onPress={() => { setCambiaNome(false); setMessaggio(null); }}>
              <Text style={styles.link}>Annulla</Text>
            </Pressable>
          ) : null}
        </View>
      );
    }
    return (
      <View style={styles.container}>
        <Text style={styles.titolo}>Profilo</Text>
        <Text style={styles.testo}>Nome utente (pubblico):</Text>
        <Text style={styles.email}>{nomeUtente ?? '...'}</Text>
        <Pressable onPress={() => { setCambiaNome(true); setNuovoNome(nomeUtente ?? ''); }}>
          <Text style={styles.link}>Cambia nome utente</Text>
        </Pressable>
        <Text style={styles.testo}>Email (solo tu la vedi):</Text>
        <Text style={styles.email}>{sessione.user.email}</Text>
        <Pulsante testo="Esci" tipo="secondario" onPress={esci} />
        {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
        <Pressable onPress={eliminaAccount}>
          <Text style={styles.eliminare}>Elimina account</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titolo}>{registrazione ? 'Crea un account' : 'Accedi'}</Text>
      <TextInput
        style={styles.campo}
        placeholder="Email"
        placeholderTextColor={Palette.testoSfumato}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.campo}
        placeholder="Password (almeno 6 caratteri)"
        placeholderTextColor={Palette.testoSfumato}
        secureTextEntry
        autoCapitalize="none"
        value={password}
        onChangeText={setPassword}
      />
      {registrazione ? (
        <Pressable style={styles.rigaEta} accessibilityRole="checkbox" accessibilityState={{ checked: dichiaroEta }} onPress={() => setDichiaroEta(!dichiaroEta)}>
          <View style={[styles.casella, dichiaroEta && styles.casellaPiena]}>{dichiaroEta ? <Icona nome="si" dimensione={16} colore={Palette.superficie} /> : null}</View>
          <Text style={styles.testoEta}>Dichiaro di avere almeno {ETA_MINIMA} anni.</Text>
        </Pressable>
      ) : null}
      {messaggio ? <Text style={styles.messaggio}>{messaggio}</Text> : null}
      <Pulsante testo={registrazione ? 'Registrati' : 'Accedi'} onPress={invia} disabled={occupato} />
      <Pressable onPress={() => { setRegistrazione(!registrazione); setMessaggio(null); }}>
        <Text style={styles.link}>
          {registrazione ? 'Hai già un account? Accedi' : 'Non hai un account? Registrati'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', backgroundColor: Palette.sfondo, padding: Spacing.four, gap: Spacing.three },
  titolo: { fontSize: 28, fontWeight: '700', color: Palette.secondario },
  testo: { fontSize: 16, color: Palette.testo },
  email: { fontSize: 18, fontWeight: '600', color: Palette.secondario },
  campo: {
    borderWidth: 1,
    borderColor: Palette.bordo,
    borderRadius: Raggio.medio,
    padding: Spacing.three,
    fontSize: 16,
    backgroundColor: Palette.superficie,
    color: Palette.secondario,
  },
  eliminare: { color: Palette.pericolo, textAlign: 'center', fontSize: 14, textDecorationLine: 'underline', marginTop: Spacing.three },
  rigaEta: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  casella: { width: 24, height: 24, borderRadius: Raggio.piccolo, borderWidth: 2, borderColor: Palette.secondario, alignItems: 'center', justifyContent: 'center' },
  casellaPiena: { backgroundColor: Palette.secondario },
  testoEta: { flex: 1, fontSize: 14, color: Palette.testo },
  link: { color: Palette.secondario, textAlign: 'center', fontSize: 15, textDecorationLine: 'underline' },
  messaggio: { backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: Spacing.two, color: Palette.avvisoTesto },
});
