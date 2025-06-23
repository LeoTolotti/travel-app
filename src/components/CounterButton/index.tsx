import { Colors } from '@/utils/colors';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  count: number;
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

export default function CounterButton({ count, setCount }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setCount(count > 0 ? count - 1 : 0)}
        activeOpacity={0.3}
      >
        <Text style={styles.symbol}>-</Text>
      </TouchableOpacity>

      <View style={styles.countBox}>
        <Text style={styles.count}>{count}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCount(count + 1)}
        activeOpacity={0.3}
      >
        <Text style={styles.symbol}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    position: 'relative',
    gap: 40,
  },
  button: {
    width: 40,
    height: 50,
    borderRadius: 20,
    backgroundColor: Colors.buttonSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  symbol: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.snow,
  },
  countBox: {
    position: 'absolute',
    backgroundColor: Colors.frost,
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: 50,
    zIndex: 1,
  },
  count: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
