import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { useWalletStore } from '../src/store/useWalletStore';

export default function RootLayout() {
  const currentUser = useWalletStore((state) => state.currentUser);
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady || !navigationState?.key) return;

    const inAuthGroup = segments[0] === 'register';

    if (!currentUser && !inAuthGroup) {
      router.replace('/register' as any);
    } else if (currentUser && inAuthGroup) {
      router.replace('/(tabs)' as any);
    }
  }, [currentUser, segments, isReady, navigationState?.key]);

  return (
    <Stack>
      <Stack.Screen name="register" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="add-asset" options={{ presentation: 'modal', title: 'Додати' }} />
    </Stack>
  );
}