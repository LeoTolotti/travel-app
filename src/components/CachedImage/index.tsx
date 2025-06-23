import FastImage from 'expo-fast-image';
import { ImageStyle } from 'react-native';

export default function CachedImage({
  uri,
  style,
}: {
  uri: string;
  style?: ImageStyle;
}) {
  return (
    <FastImage
      source={{ uri }}
      style={style}
      cache="immutable"
      resizeMode="cover"
    />
  );
}
