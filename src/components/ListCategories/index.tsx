import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import { winterDestinations } from '@/database/destinations';
import { Colors } from '@/utils/colors';

interface Props {
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
}

export default function ListCategories({
  selectedCategory,
  setSelectedCategory,
}: Props) {
  const [categories, setCategories] = useState<string[]>(['']);

  useEffect(() => {
    const allCategories = Array.from(
      new Set(
        winterDestinations.flatMap((destination) => destination.categories),
      ),
    );
    setCategories(['All', ...allCategories]);
  }, []);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.containerScroll}
    >
      {categories.map((category, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => setSelectedCategory(category)}
          style={[
            styles.button,
            selectedCategory === category && styles.selectedButton,
          ]}
        >
          <Text
            style={[
              styles.categoryText,
              selectedCategory === category && styles.selectedText,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerScroll: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    padding: 15,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  selectedButton: {},
  categoryText: {
    color: '#000',
  },
  selectedText: {
    color: Colors.background,
    fontWeight: 900,
  },
});
