import { Colors } from '@/utils/colors';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { heightHeader } from '../HeaderTabs';
import { ReactElement } from 'react';

interface Props {
  children: ReactElement;
}

export default function DescriptionTab({ children }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { marginTop: insets.top + heightHeader }]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },
});
