import { useEffect } from 'react';
import { router } from 'expo-router';
import { View, Text, ActivityIndicator } from 'react-native';
import { texts } from '@/database/texts';

export default function Index() {
  useEffect(() => {
    router.replace('/welcome');
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#6A62B7" />
      <Text>{texts.en.loading}</Text>
    </View>
  );
}
