import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import DestinationCard from '@/components/DestinationCard';
import ModalSelected from '@/components/ModalSelected';
import { winterDestinations } from '@/database/destinations';
import type { Destination } from '@/types/destination';
import { filterByCategory } from '@/utils/destination';

interface Props {
  selectedCategory: string;
  destinations?: Destination[];
}

export default function ListDestinations({
  selectedCategory,
  destinations = winterDestinations,
}: Props) {
  const [selected, setSelected] = useState<Destination | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const visible = useMemo(
    () => filterByCategory(destinations, selectedCategory),
    [destinations, selectedCategory],
  );

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    );
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      decelerationRate="fast"
    >
      {visible.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          isFavorite={favorites.includes(destination.id)}
          onPress={() => setSelected(destination)}
          onToggleFavorite={() => toggleFavorite(destination.id)}
        />
      ))}
      <ModalSelected
        selectedDestination={selected}
        onClose={() => setSelected(null)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
});
