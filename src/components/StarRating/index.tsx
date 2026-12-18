import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { starCounts } from '@/utils/destination';

interface StarRatingProps {
  /** 0 to 5, e.g. 3.5 */
  rating: number;
  size?: number;
  color?: string;
}

export default function StarRating({
  rating,
  size = 20,
  color = '#FFD700',
}: StarRatingProps) {
  const { full, half, empty } = starCounts(rating);

  return (
    <View
      style={styles.container}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Rated ${rating.toFixed(1)} out of 5`}
    >
      {Array.from({ length: full }, (_, i) => (
        <Ionicons key={`full-${i}`} name="star" size={size} color={color} />
      ))}
      {half === 1 && <Ionicons name="star-half" size={size} color={color} />}
      {Array.from({ length: empty }, (_, i) => (
        <Ionicons
          key={`empty-${i}`}
          name="star-outline"
          size={size}
          color={color}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
});
