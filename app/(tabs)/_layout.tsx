import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { useWalletStore } from '../../src/store/useWalletStore';

export default function TabLayout() {
  const isDarkMode = useWalletStore((state) => state.isDarkMode);
  const bgColor = isDarkMode ? '#121212' : '#ffffff';

  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#2f95dc',
      tabBarInactiveTintColor: isDarkMode ? '#666' : '#999',
      tabBarStyle: { backgroundColor: bgColor, borderTopColor: isDarkMode ? '#333' : '#eee', height: 60 },
      headerStyle: { backgroundColor: bgColor, elevation: 0, shadowOpacity: 0 },
      headerTintColor: isDarkMode ? '#fff' : '#000',
    }}>
      <Tabs.Screen name="index" options={{ title: 'Гаманець', tabBarIcon: ({ color }) => <Ionicons name="wallet" size={24} color={color} /> }} />
      <Tabs.Screen name="rates" options={{ title: 'Курси', tabBarIcon: ({ color }) => <Ionicons name="trending-up" size={24} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Профіль', tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} /> }} />
    </Tabs>
  );
}