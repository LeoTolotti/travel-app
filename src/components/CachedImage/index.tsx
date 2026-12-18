import { Image } from 'expo-image';
import type { ImageStyle, StyleProp } from 'react-native';

/** Remote image cached on disk after the first load. */
export default function CachedImage({
  uri,
  style,
}: {
  uri: string;
  style?: StyleProp<ImageStyle>;
}) {
  return (
    <Image
      source={{ uri }}
      style={style}
      cachePolicy="disk"
      contentFit="cover"
      transition={200}
    />
  );
}
