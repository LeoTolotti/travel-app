import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  View,
  Dimensions,
} from 'react-native';
import { winterDestinations } from '@/database/destinations';
import Ionicons from '@expo/vector-icons/Ionicons';
import StarRating from '@/components/StarRating';
import ModalSelected from '@/components/ModalSelected';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
type Destination = (typeof winterDestinations)[number];

interface Props {
  selectedCategory: string;
}

export default function ListDestinations({ selectedCategory }: Props) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [selectedDestination, setSelectedDestination] = useState<
    (typeof winterDestinations)[0] | null
  >(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const openModal = (destination: Destination) => {
    setSelectedDestination(destination);
    setModalVisible(true);
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    if (selectedCategory === 'All') {
      setDestinations(winterDestinations);
    } else {
      const filtered = winterDestinations.filter((destination) =>
        destination.categories.includes(selectedCategory),
      );
      setDestinations(filtered);
    }
  }, [selectedCategory]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.containerScroll}
      decelerationRate="fast"
    >
      {destinations.map((destiny, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.8}
          style={[styles.card, { width: screenWidth * 0.9 }]}
          onPress={() => openModal(destiny)}
        >
          <Image
            style={styles.image}
            source={{ uri: destiny.image }}
            resizeMode="cover"
          />
          <View style={styles.overlay}>
            <View>
              <Text style={styles.name}>{destiny.name}</Text>
              <StarRating rating={destiny.rating}></StarRating>
            </View>
            <TouchableOpacity
              onPress={() => toggleFavorite(destiny.id)}
              style={styles.tapFavorite}
            >
              <Ionicons
                name={
                  favorites.includes(destiny.id) ? 'heart' : 'heart-outline'
                }
                size={24}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}
      <ModalSelected
        modalVisible={modalVisible}
        selectedDestination={selectedDestination}
        setModalVisible={setModalVisible}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerScroll: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },

  card: {
    width: screenWidth * 0.9,
    height: Math.min(screenHeight * 0.65),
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
  tapFavorite: {
    padding: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    alignItems: 'center',
  },
  modalImage: {
    width: '100%',
    height: screenHeight * 0.4,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
  },
});
