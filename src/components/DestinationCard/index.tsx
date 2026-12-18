import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CachedImage from '@/components/CachedImage';
import StarRating from '@/components/StarRating';
import type { Destination } from '@/types/destination';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface Props {
  destination: Destination;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export default function DestinationCard({
  destination,
  isFavorite,
  onPress,
  onToggleFavorite,
}: Props) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.card} onPress={onPress}>
      <CachedImage uri={destination.image} style={styles.image} />
      <View style={styles.overlay}>
        <View>
          <Text style={styles.name}>{destination.name}</Text>
          <StarRating rating={destination.rating} />
        </View>
        <TouchableOpacity
          onPress={onToggleFavorite}
          style={styles.favorite}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite
              ? `Remove ${destination.name} from favorites`
              : `Add ${destination.name} to favorites`
          }
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color="#fff"
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: screenWidth * 0.9,
    height: screenHeight * 0.65,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#f2f2f2',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  name: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  favorite: {
    padding: 8,
  },
});
