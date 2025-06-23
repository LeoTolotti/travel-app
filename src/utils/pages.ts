import { router } from 'expo-router';

export const Pages = {
  index: () => router.navigate('/'),
  welcome: () => router.navigate('/welcome'),
  home: () => router.navigate('/(tabs)/home'),
  profile: () => router.navigate('/(tabs)/profile'),
  calendar: () => router.navigate('/(tabs)/calendar'),
  search: () => router.navigate('/(tabs)/search'),
};
