import { useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, Text, View } from 'react-native';

import { Icona, type NomeIcona } from '@/components/icona';
import { Pulsante } from '@/components/pulsante';
import { Scheda } from '@/components/scheda';
import { Palette } from '@/constants/theme';
import { cercaInfo, type InfoLuogo } from '@/lib/info-luogo';
import type { Mezzo } from '@/lib/percorso';

// "libero" = punto qualsiasi scelto tenendo premuto sulla mappa (non è un luogo con un nome).
export type LuogoMappa = { nome: string; classe?: string; sottoclasse?: string; lat: number; lon: number; libero?: boolean };

type Props = {
  luogo: LuogoMappa;
  bottom: number;
  onPercorso: (luogo: LuogoMappa, mezzo: Mezzo) => void;
  onChiudi: () => void;
};

// Nomi italiani delle categorie più comuni dei luoghi di OpenStreetMap (sottoclasse o classe).
const CATEGORIE: Record<string, string> = {
  restaurant: 'Ristorante', cafe: 'Bar / caffè', bar: 'Bar', pub: 'Pub', fast_food: 'Fast food', ice_cream: 'Gelateria', bakery: 'Panetteria',
  supermarket: 'Supermercato', convenience: 'Minimarket', grocery: 'Alimentari', butcher: 'Macelleria', clothes: 'Abbigliamento', shoes: 'Calzature',
  sports: 'Articoli sportivi', outdoor: 'Articoli outdoor', hairdresser: 'Parrucchiere', florist: 'Fiorista', kiosk: 'Edicola', shop: 'Negozio',
  hotel: 'Hotel', hostel: 'Ostello', guest_house: 'Affittacamere', motel: 'Motel', camp_site: 'Campeggio', alpine_hut: 'Rifugio', chalet: 'Chalet', lodging: 'Alloggio',
  pharmacy: 'Farmacia', hospital: 'Ospedale', doctors: 'Medico', dentist: 'Dentista', clinic: 'Ambulatorio', bank: 'Banca', atm: 'Bancomat', post: 'Posta', post_office: 'Ufficio postale',
  information: 'Informazioni turistiche', museum: 'Museo', castle: 'Castello', attraction: 'Attrazione', viewpoint: 'Punto panoramico', monument: 'Monumento', place_of_worship: 'Luogo di culto',
  school: 'Scuola', kindergarten: 'Asilo', library: 'Biblioteca', townhall: 'Municipio', police: 'Polizia', fire_station: 'Vigili del fuoco',
  parking: 'Parcheggio', fuel: 'Distributore', charging_station: 'Ricarica elettrica', bus: 'Fermata autobus', bus_stop: 'Fermata autobus', railway: 'Stazione', station: 'Stazione',
  playground: 'Parco giochi', park: 'Parco', pitch: 'Campo sportivo', swimming_pool: 'Piscina', ski: 'Sci', cable_car: 'Impianto di risalita', picnic_site: 'Area picnic', toilets: 'Servizi igienici',
};

function categoria(l: LuogoMappa): string {
  const chiave = (l.sottoclasse && CATEGORIE[l.sottoclasse] ? l.sottoclasse : undefined) ?? (l.classe && CATEGORIE[l.classe] ? l.classe : undefined);
  if (chiave) return CATEGORIE[chiave];
  const grezzo = l.sottoclasse || l.classe || 'Luogo';
  return grezzo.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
}

// Riga con icona e testo; con "apri" si tocca e apre telefono o sito.
function Dato({ icona, testo, apri }: { icona: NomeIcona; testo: string; apri?: string }) {
  return (
    <View style={styles.dato}>
      <Icona nome={icona} dimensione={18} colore={Palette.testo} />
      <Text style={[styles.testoDato, apri && styles.link]} onPress={apri ? () => Linking.openURL(apri) : undefined} numberOfLines={icona === 'sito' ? 1 : undefined}>
        {testo}
      </Text>
    </View>
  );
}

// Scheda di un luogo toccato sulla mappa (negozio, ristorante, rifugio...): come nelle app di mappe.
export function SchedaLuogo({ luogo, bottom, onPercorso, onChiudi }: Props) {
  const [info, setInfo] = useState<InfoLuogo | null | undefined>(undefined);
  const [cerco, setCerco] = useState(false);

  async function piuInfo() {
    setCerco(true);
    setInfo(await cercaInfo(luogo.nome, luogo.lat, luogo.lon));
    setCerco(false);
  }

  const vuota = info && !info.indirizzo && !info.orari && !info.telefono && !info.sito;

  return (
    <Scheda titolo={luogo.nome} bottom={bottom} onChiudi={onChiudi}>
      <Text style={styles.categoria}>{luogo.libero ? `${luogo.lat.toFixed(5)}, ${luogo.lon.toFixed(5)}` : categoria(luogo)}</Text>

      <View style={styles.riga}>
        <Pulsante style={styles.meta} icona="piedi" testo="A piedi" onPress={() => onPercorso(luogo, 'piedi')} />
        <Pulsante style={styles.meta} icona="auto" testo="In auto" tipo="secondario" onPress={() => onPercorso(luogo, 'auto')} />
      </View>

      {info === undefined && !luogo.libero ? (
        <Pulsante testo={cerco ? 'Cerco...' : 'Più informazioni'} tipo="secondario" onPress={piuInfo} disabled={cerco} />
      ) : null}
      {cerco ? <ActivityIndicator /> : null}
      {info === null ? <Text style={styles.nota}>Non riesco a leggere altre informazioni ora. Riprova più tardi.</Text> : null}
      {vuota ? <Text style={styles.nota}>Su OpenStreetMap non ci sono altre informazioni su questo luogo.</Text> : null}
      {info?.indirizzo ? <Dato icona="indirizzo" testo={info.indirizzo} /> : null}
      {info?.orari ? <Dato icona="orario" testo={info.orari} /> : null}
      {info?.telefono ? <Dato icona="telefono" testo={info.telefono} apri={`tel:${info.telefono}`} /> : null}
      {info?.sito ? <Dato icona="sito" testo={info.sito} apri={info.sito} /> : null}
      {info ? <Text style={styles.nota}>Informazioni scritte dagli utenti di OpenStreetMap: possono essere incomplete o non aggiornate.</Text> : null}
    </Scheda>
  );
}

const styles = StyleSheet.create({
  categoria: { fontSize: 14, color: Palette.testo },
  riga: { flexDirection: 'row', gap: 8, marginTop: 4 },
  meta: { flex: 1 },
  dato: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  testoDato: { flex: 1, fontSize: 15, color: Palette.secondario },
  link: { color: Palette.posizione, textDecorationLine: 'underline' },
  nota: { fontSize: 13, color: Palette.testoTenue },
});
