import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import { Palette } from '@/constants/theme';

// Icone dell'app: SF Symbols su iPhone, Material Symbols su Android. Si aggiungono solo qui.
// Niente emoji come icone: cambiano aspetto da un telefono all'altro e non seguono i nostri colori.
const SIMBOLI = {
  piedi: { ios: 'figure.walk', android: 'directions_walk' },
  auto: { ios: 'car.fill', android: 'directions_car' },
  sentieri: { ios: 'figure.hiking', android: 'hiking' },
  satellite: { ios: 'globe.europe.africa.fill', android: 'satellite_alt' },
  indirizzo: { ios: 'mappin.and.ellipse', android: 'location_on' },
  orario: { ios: 'clock', android: 'schedule' },
  telefono: { ios: 'phone', android: 'call' },
  sito: { ios: 'globe', android: 'language' },
  attenzione: { ios: 'exclamationmark.triangle.fill', android: 'warning' },
  fotocamera: { ios: 'camera', android: 'photo_camera' },
  posizione: { ios: 'location.fill', android: 'my_location' },
  aggiungi: { ios: 'plus', android: 'add' },
  altro: { ios: 'ellipsis', android: 'more_horiz' },
  chiudi: { ios: 'xmark', android: 'close' },
  si: { ios: 'checkmark', android: 'check' },
  apri: { ios: 'chevron.down', android: 'expand_more' },
  goccia: { ios: 'drop.fill', android: 'water_drop' },
  scudo: { ios: 'checkmark.shield.fill', android: 'verified_user' },
  passaporto: { ios: 'book.closed.fill', android: 'menu_book' },
  timbro: { ios: 'checkmark.seal.fill', android: 'approval' },
  avanti: { ios: 'chevron.right', android: 'chevron_right' },
  riduci: { ios: 'chevron.up', android: 'expand_less' },
} satisfies Record<string, Exclude<SymbolViewProps['name'], string>>;

export type NomeIcona = keyof typeof SIMBOLI;

// L'icona accompagna sempre un testo o un'etichetta di accessibilità: da sola non viene letta ad alta voce.
export function Icona({ nome, dimensione = 20, colore = Palette.secondario }: { nome: NomeIcona; dimensione?: number; colore?: string }) {
  const { ios, android } = SIMBOLI[nome];
  return <SymbolView name={{ ios, android, web: android }} size={dimensione} tintColor={colore} accessible={false} />;
}
