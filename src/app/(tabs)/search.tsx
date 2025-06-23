import CardLocations from '@/components/CardLocations';
import DescriptionTab from '@/components/DescriptionTab';
import { FocusAnimatedView } from '@/components/FocusAnimatedView';
import HeaderTabs from '@/components/HeaderTabs';
import ModalSelected from '@/components/ModalSelected';
import { winterDestinations } from '@/database/destinations';
import { texts } from '@/database/texts';
import { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  Dimensions,
} from 'react-native';
const { width: screenWidth } = Dimensions.get('window');
type Destination = (typeof winterDestinations)[number];

export default function Search() {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(winterDestinations);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const filtered = winterDestinations.filter(
      (item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.categories.some((category) =>
          category.toLowerCase().includes(searchText.toLowerCase()),
        ),
    );
    setFilteredData(filtered);
  }, [searchText]);

  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const openModal = (destination: Destination) => {
    setSelectedDestination(destination);
    setModalVisible(true);
  };

  return (
    <FocusAnimatedView style={styles.centered}>
      <>
        <View style={styles.container}>
          <HeaderTabs text={texts.en.discover} />
          <DescriptionTab>
            <View style={styles.content}>
              <TextInput
                placeholder={texts.en.searchPlaceholder}
                style={styles.input}
                value={searchText}
                onChangeText={setSearchText}
              />
              <ScrollView
                contentContainerStyle={styles.containerScroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {filteredData.map((item, index) => (
                  <CardLocations
                    destiny={item}
                    openModal={openModal}
                    key={index}
                  />
                ))}
              </ScrollView>
            </View>
          </DescriptionTab>
        </View>

        <ModalSelected
          modalVisible={modalVisible}
          selectedDestination={selectedDestination}
          setModalVisible={setModalVisible}
        />
      </>
    </FocusAnimatedView>
  );
}

const styles = StyleSheet.create({
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  content: {
    marginTop: 10,
    width: screenWidth,
    padding: 15,
  },
  containerScroll: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 200,
  },

  text: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  input: {
    height: 40,
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginVertical: 12,
  },
});
