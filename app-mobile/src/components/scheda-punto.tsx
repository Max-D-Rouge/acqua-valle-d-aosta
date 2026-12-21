import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { FilaFoto } from '@/components/fila-foto';
import { FotoPunto } from '@/components/foto-punto';
import { Icona } from '@/components/icona';
import { Pulsante } from '@/components/pulsante';
import { Scheda } from '@/components/scheda';
import { SegnalaPunto } from '@/components/segnala-punto';
import { SegnalaUtente } from '@/components/segnala-utente';
import { TimbraPunto } from '@/components/timbra-punto';
import { Palette, Raggio } from '@/constants/theme';
import type { Potabilita, PuntoAcqua, TipoPunto } from '@/data/punti';
import { useFoto } from '@/hooks/use-foto';
import type { Mezzo } from '@/lib/percorso';
import { supabase } from '@/lib/supabase';

type Props = {
  punto: PuntoAcqua;
  ricarica: () => void;
  // Distanza dal bordo basso dello schermo (per stare sopra la barra delle schede).
  bottom: number;
  // Chiamata da "Percorso sentieri": il calcolo lo fa la schermata della mappa.
  onPercorso: (punto: PuntoAcqua, mezzo: Mezzo) => void;
};

// Stesso verde / rosso / grigio dei pallini sulla mappa (mappa.tsx).
const POTABILITA: Record<Potabilita, { colore: string; etichetta: string }> = {
  potabile: { colore: Palette.ok, etichetta: 'Indicata come potabile' },
  non_potabile: { colore: Palette.pericolo, etichetta: 'Indicata come NON potabile' },
  non_verificato: { colore: '#8a94a0', etichetta: 'Potabilità non verificata' },
};

const TIPI: Record<TipoPunto, string> = {
  fontana: 'Fontana',
  fontanella: 'Fontanella',
  sorgente: 'Sorgente',
  punto_struttura: 'In una struttura',
  altro: 'Altro',
};

// Avviso fisso (requisito RQ-01): i dati li inseriscono gli utenti.
const AVVISO_ACQUA = "Informazione inserita dagli utenti: non garantisce che l'acqua sia sicura. In caso di dubbio non bere.";

type Dettaglio = { testo: string; tono: 'ok' | 'no' };

// Dettagli mostrati in "Maggiori informazioni": solo i valori conosciuti (non "non so").
function dettagli(p: PuntoAcqua): Dettaglio[] {
  const righe: Dettaglio[] = [];
  if (p.stato === 'funzionante') righe.push({ testo: 'Funziona', tono: 'ok' });
  if (p.stato === 'non_funzionante') righe.push({ testo: 'Non funziona', tono: 'no' });
  if (p.bottiglia === 'si') righe.push({ testo: 'Si può riempire una bottiglia', tono: 'ok' });
  if (p.bottiglia === 'no') righe.push({ testo: 'Non adatta a riempire bottiglie', tono: 'no' });
  if (p.accesso === 'strada') righe.push({ testo: 'Raggiungibile su strada', tono: 'ok' });
  if (p.accesso === 'sentiero') righe.push({ testo: 'Raggiungibile su sentiero', tono: 'ok' });
  if (p.accesso === 'entrambi') righe.push({ testo: 'Raggiungibile su strada e su sentiero', tono: 'ok' });
  if (p.carrozzina === 'si') righe.push({ testo: 'Accessibile in carrozzina', tono: 'ok' });
  if (p.carrozzina === 'no') righe.push({ testo: 'Non accessibile in carrozzina', tono: 'no' });
  if (p.stagionalita === 'tutto_anno') righe.push({ testo: "Disponibile tutto l'anno", tono: 'ok' });
  if (p.stagionalita === 'stagionale') righe.push({ testo: p.stagionalita_nota ? `Stagionale: ${p.stagionalita_nota}` : 'Stagionale', tono: 'no' });
  return righe;
}

// Scheda del punto: compatta (nome, tipo, potabilità) con un pulsante per le maggiori informazioni.
export function SchedaPunto({ punto, ricarica, bottom, onPercorso }: Props) {
  const [aperta, setAperta] = useState(false);
  // Su schermi piccoli i dettagli si accorciano, così la scheda non esce in alto.
  const { height } = useWindowDimensions();
  const { foto, ricarica: ricaricaFoto } = useFoto(punto.id);
  const [autore, setAutore] = useState<string | null>(null);

  // Il nome utente di chi ha aggiunto il punto si legge solo quando si aprono le maggiori informazioni.
  useEffect(() => {
    if (!aperta || !punto.autore) return;
    supabase
      .from('profili')
      .select('nome_utente')
      .eq('id', punto.autore)
      .maybeSingle()
      .then(({ data }) => setAutore(data?.nome_utente ?? null));
  }, [aperta, punto.autore]);
  const pot = POTABILITA[punto.potabile];
  const righe = dettagli(punto);
  // Punto non di esempio senza autore: l'utente che lo ha aggiunto ha eliminato l'account.
  const senzaAutore = !punto.autore && !punto.esempio;
  const sottotitolo = [punto.frazione, punto.comune, TIPI[punto.tipo]].filter(Boolean).join(' · ');

  return (
    <Scheda titolo={punto.nome} bottom={bottom}>
      <Text style={styles.sottotitolo}>{sottotitolo}</Text>
      <View style={styles.potabilita}>
        <View style={[styles.pallino, { backgroundColor: pot.colore }]} />
        <Text style={styles.testoPotabilita}>{pot.etichetta}</Text>
      </View>

      {senzaAutore ? (
        <View style={styles.daControllare}>
          <Icona nome="attenzione" dimensione={16} colore={Palette.avviso} />
          <Text style={styles.testoDaControllare}>Da controllare: l'autore non c'è più</Text>
        </View>
      ) : null}

      <FilaFoto foto={foto} ricarica={ricaricaFoto} />

      <View style={styles.rigaPercorsi}>
        <Pulsante style={styles.meta} icona="piedi" testo="A piedi" onPress={() => onPercorso(punto, 'piedi')} />
        <Pulsante style={styles.meta} icona="auto" testo="In auto" tipo="secondario" onPress={() => onPercorso(punto, 'auto')} />
      </View>

      <TimbraPunto puntoId={punto.id} lat={punto.lat} lon={punto.lon} />

      <Pressable style={styles.espandi} onPress={() => setAperta(!aperta)} accessibilityRole="button" accessibilityState={{ expanded: aperta }}>
        <Text style={styles.testoEspandi}>{aperta ? 'Meno informazioni' : 'Maggiori informazioni'}</Text>
        <Icona nome={aperta ? 'riduci' : 'apri'} dimensione={16} />
      </Pressable>

      {aperta ? (
        <ScrollView style={[styles.dettagli, { maxHeight: Math.min(280, height * 0.32) }]} nestedScrollEnabled>
          {righe.length > 0 ? (
            <View style={styles.righe}>
              {righe.map((r) => (
                <View key={r.testo} style={styles.dettaglio}>
                  <Icona nome={r.tono === 'ok' ? 'si' : 'chiudi'} dimensione={16} colore={r.tono === 'ok' ? Palette.ok : Palette.avviso} />
                  <Text style={styles.testoDettaglio}>{r.testo}</Text>
                </View>
              ))}
            </View>
          ) : (
            <Text style={styles.vuoto}>Nessun dettaglio inserito per questo punto.</Text>
          )}
          {punto.descrizione ? <Text style={styles.descrizione}>{punto.descrizione}</Text> : null}
          <FotoPunto puntoId={punto.id} lat={punto.lat} lon={punto.lon} quante={foto.length} ricarica={ricaricaFoto} />
          {autore ? <Text style={styles.autore}>Aggiunto da {autore}</Text> : null}
          {autore && punto.autore ? <SegnalaUtente utenteId={punto.autore} puntoId={punto.id} /> : null}
          {senzaAutore ? <Text style={styles.avvisoAutore}>L'utente che ha aggiunto questo punto ha eliminato l'account: le informazioni potrebbero non essere aggiornate. Aiutaci a controllarle con le segnalazioni qui sotto.</Text> : null}
          <Text style={styles.titolo}>Aiutaci a tenerla aggiornata</Text>
          <SegnalaPunto puntoId={punto.id} onFatto={ricarica} />
          <Text style={styles.avviso}>{AVVISO_ACQUA}</Text>
        </ScrollView>
      ) : null}
    </Scheda>
  );
}

const styles = StyleSheet.create({
  sottotitolo: { fontSize: 14, color: Palette.testo },
  pallino: { width: 10, height: 10, borderRadius: 5 },
  potabilita: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testoPotabilita: { fontSize: 14, color: Palette.testo },
  rigaPercorsi: { flexDirection: 'row', gap: 8, marginTop: 4 },
  meta: { flex: 1 },
  espandi: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 40 },
  testoEspandi: { fontSize: 15, fontWeight: '600', color: Palette.secondario },
  dettagli: { marginTop: 4 },
  righe: { gap: 8 },
  dettaglio: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testoDettaglio: { flex: 1, fontSize: 15, color: Palette.testo },
  vuoto: { fontSize: 14, color: Palette.testo },
  descrizione: { fontSize: 14, color: Palette.testo, marginTop: 8 },
  daControllare: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  testoDaControllare: { fontSize: 14, color: Palette.avviso },
  avvisoAutore: { fontSize: 13, color: Palette.avvisoTesto, backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: 10, marginTop: 8 },
  autore: { fontSize: 13, color: Palette.testo, marginTop: 6 },
  titolo: { fontSize: 14, fontWeight: '700', color: Palette.secondario, marginTop: 12 },
  avviso: { fontSize: 13, color: Palette.avvisoTesto, backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: 10, marginTop: 10 },
});
