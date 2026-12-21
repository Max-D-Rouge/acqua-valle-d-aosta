import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Tendina } from '@/components/tendina';
import { Palette, Raggio, Spacing } from '@/constants/theme';

export default function InformazioniScreen() {
  return (
    <ScrollView style={styles.sfondo} contentContainerStyle={styles.container}>
      <Text style={styles.titolo}>Informazioni</Text>

      <View style={styles.avviso}>
        <Text style={styles.avvisoTesto}>
          Informazione inserita dagli utenti: non garantisce che l'acqua sia sicura. In caso di dubbio non bere.
        </Text>
      </View>

      <Tendina titolo="Età">
        <Text style={styles.testo}>
          Per registrarti devi dichiarare di avere almeno 14 anni. È solo una dichiarazione: non verifichiamo l'età e non la salviamo.
        </Text>
      </Tendina>

      <Tendina titolo="La tua posizione">
        <Text style={styles.testo}>
          La posizione GPS serve solo sul tuo telefono per orientarti sulla mappa: non viene salvata né inviata.
          Diventa pubblica solo se crei un nuovo punto e lo confermi in modo esplicito.
        </Text>
      </Tendina>

      <Tendina titolo="Percorsi e navigazione">
        <Text style={styles.testo}>
          Quando chiedi un percorso, la tua posizione e la destinazione vengono inviate al servizio OpenRouteService
          (HeiGIT) per calcolarlo. Durante la navigazione la posizione resta nel telefono e viene inviata di nuovo solo
          se serve ricalcolare il percorso. Non la salviamo.
        </Text>
        <Text style={styles.testo}>
          Tieni premuto in un punto qualsiasi della mappa per farti portare lì. A piedi l'app preferisce sentieri e strade
          secondarie ed evita la statale quando può: se ne resta un tratto, te lo dice prima di partire.
        </Text>
      </Tendina>

      <Tendina titolo="Luoghi sulla mappa">
        <Text style={styles.testo}>
          Se tocchi "Più informazioni" su un luogo, il suo nome e le sue coordinate (non la tua posizione) vengono
          inviati a Nominatim, il servizio di ricerca di OpenStreetMap. Le informazioni dipendono da ciò che gli utenti
          di OpenStreetMap hanno inserito.
        </Text>
      </Tendina>

      <Tendina titolo="Sentieri">
        <Text style={styles.testo}>
          I sentieri mostrati sono quelli della rete ufficiale della Regione, aggiornati al 14 dicembre 2026. Possono
          essere danneggiati o chiusi, soprattutto in inverno o dopo forti piogge: prima di partire controlla le
          condizioni.
        </Text>
      </Tendina>

      <Tendina titolo="Foto dei punti">
        <Text style={styles.testo}>
          Le foto si scattano solo dentro l'app e solo vicino al punto: la posizione serve una volta sola per
          verificarlo e non viene salvata. Le foto caricate sono visibili a tutti e collegate al tuo account: puoi
          eliminare le tue, e chiunque può segnalare una foto. Fotografa solo il punto d'acqua, senza persone
          riconoscibili.
        </Text>
      </Tendina>

      <Tendina titolo="Passaporto e traguardi">
        <Text style={styles.testo}>
          Per avere un timbro devi essere vicino alla fontana e scattare una foto sul momento. La posizione serve una
          volta sola per verificarlo e non viene salvata. Del timbro salviamo la fontana e il giorno; insieme alla foto
          il servizio che la conserva (Supabase) registra anche l'ora del caricamento.
        </Text>
        <Text style={styles.testo}>
          Timbri, foto e traguardi li vedi solo tu. Gli amministratori dell'app possono vedere timbri e foto dal
          pannello di gestione. Se elimini l'account vengono cancellati.
        </Text>
      </Tendina>

      <Tendina titolo="Mappa">
        <Text style={styles.testo}>
          Per mostrare la mappa il telefono scarica le immagini da server esterni (OpenFreeMap, EOX, AGEA, AWS): questi
          servizi vedono l'indirizzo internet del telefono e la zona che stai guardando.
        </Text>
      </Tendina>

      <Tendina titolo="Crediti">
        <Text style={styles.testo}>Dati della mappa: © OpenStreetMap contributors.</Text>
        <Text style={styles.testo}>Mappa di base: OpenFreeMap.</Text>
        <Text style={styles.testo}>Visualizzazione della mappa: MapLibre.</Text>
        <Text style={styles.testo}>Satellite: EOxCloudless (Sentinel-2, Copernicus) e ortofoto AGEA (CC BY 4.0).</Text>
        <Text style={styles.testo}>Rilievo 3D: Terrain Tiles (Mapzen/Tilezen, dati EU-DEM Copernicus).</Text>
        <Text style={styles.testo}>Percorsi: OpenRouteService (HeiGIT). Informazioni sui luoghi: Nominatim.</Text>
        <Text style={styles.testo}>
          Sentieri: Dati forniti dalla Struttura Forestazione e Sentieristica della Regione Autonoma Valle d'Aosta.
          Licenza CC BY 4.0 (creativecommons.org/licenses/by/4.0). Linee semplificate.
        </Text>
        <Text style={styles.testo}>Confine della Valle d'Aosta: © OpenStreetMap contributors (licenza ODbL). Non è un'indicazione legale.</Text>
      </Tendina>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sfondo: { flex: 1, backgroundColor: Palette.sfondo },
  container: { padding: Spacing.four, paddingTop: Spacing.six, gap: Spacing.three },
  titolo: { fontSize: 28, fontWeight: '700', color: Palette.secondario },
  testo: { fontSize: 16, color: Palette.testo, lineHeight: 22 },
  avviso: { backgroundColor: Palette.avvisoSfondo, borderRadius: Raggio.piccolo, padding: Spacing.three },
  avvisoTesto: { color: Palette.avvisoTesto, fontSize: 16, lineHeight: 22 },
});
