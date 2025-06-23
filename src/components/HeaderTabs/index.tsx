import { Colors } from '@/utils/colors';
import { Pages } from '@/utils/pages';
import { URLs } from '@/utils/urls';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  text: string;
}

export const heightHeader = 50;

export default function HeaderTabs({ text }: Props) {
  const insets = useSafeAreaInsets();
  const handleProfile = () => Pages.profile();

  return (
    <View style={[styles.header, { top: insets.top }]}>
      <Text style={styles.text}>{text}</Text>
      <Pressable style={styles.boxImage} onPress={handleProfile}>
        <Image
          style={styles.image}
          source={{
            uri: URLs.headerTabs,
          }}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    height: heightHeader,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: 'Merriweather',
    color: Colors.shadow,
    fontSize: 32,
  },
  boxImage: {
    position: 'absolute',
    right: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
  },
  image: {
    width: 46,
    aspectRatio: 1,
    borderRadius: '100%',
  },
});
