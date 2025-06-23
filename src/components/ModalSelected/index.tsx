import StarRating from '@/components/StarRating';
import { Ionicons } from '@expo/vector-icons';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const borderRadiusTop = Math.min(screenWidth, screenHeight) * 0.15;

import { winterDestinations } from '@/database/destinations';
import { Colors } from '@/utils/colors';
import CounterButton from '@/components/CounterButton';
import { useState } from 'react';
import CachedImage from '../CachedImage';
import { texts } from '@/database/texts';
type Destination = (typeof winterDestinations)[number];

interface Props {
  modalVisible: boolean;
  setModalVisible: (visible: boolean) => void;
  selectedDestination: Destination | null;
}

export default function ModalSelected({
  modalVisible,
  setModalVisible,
  selectedDestination,
}: Props) {
  const [count, setCount] = useState<number>(0);

  return (
    <Modal visible={modalVisible} animationType="slide" transparent={false}>
      <View style={styles.modalContainer}>
        <TouchableOpacity
          onPress={() => setModalVisible(false)}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={32} color="#000" />
        </TouchableOpacity>
        {selectedDestination && (
          <>
            <CachedImage
              uri={selectedDestination.image}
              style={styles.modalImage}
            />

            <View style={styles.container}>
              <View style={styles.boxDescription}>
                <View>
                  <Text style={styles.modalTitle}>
                    {selectedDestination.name.split(',')[0]}
                  </Text>
                  <Text style={styles.modalText}>
                    <Ionicons name="location-outline" />{' '}
                    {selectedDestination.name.split(',')[1]}
                  </Text>
                  <StarRating rating={selectedDestination.rating} />
                </View>

                <View style={styles.boxCount}>
                  <CounterButton count={count} setCount={setCount} />

                  <Text style={styles.modalText}>
                    <Ionicons name="time-outline" /> {selectedDestination.days}{' '}
                    dias
                  </Text>
                </View>

                <View>
                  <Text style={styles.modalTitle}>{texts.en.description}</Text>
                  <Text style={styles.modalText}>
                    {selectedDestination.description}
                  </Text>
                </View>
              </View>

              <View style={styles.boxBuy}>
                <Text style={styles.modalTitle}>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(selectedDestination.price * count)}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setModalVisible(false);
                    setCount(0);
                  }}
                  style={styles.buyButton}
                >
                  <Text style={styles.textButton}>{texts.en.buyNow}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    position: 'relative',
  },
  container: {
    height: screenHeight * 0.6,
    position: 'absolute',
    bottom: 0,
    zIndex: 2,
    backgroundColor: Colors.snow,
    borderRadius: borderRadiusTop,
    padding: 30,
  },
  modalImage: {
    width: '100%',
    height: screenHeight * 0.5,
    zIndex: 1,
  },
  boxCount: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 20,
  },
  boxBuy: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
    paddingBottom: 20,
  },
  boxDescription: {
    flex: 1,
    gap: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  textButton: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.snow,
  },
  modalText: {
    fontSize: 16,
    fontWeight: '500',
  },
  buyButton: {
    backgroundColor: Colors.buttonSecondary,
    padding: 20,
    borderRadius: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
    borderRadius: '100%',
    backgroundColor: Colors.snow,
  },
});
