import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Mappa</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="map"
          md="map"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profilo">
        <NativeTabs.Trigger.Label>Profilo</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="person.crop.circle"
          md="account_circle"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="informazioni">
        <NativeTabs.Trigger.Label>Informazioni</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="info.circle"
          md="info"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
