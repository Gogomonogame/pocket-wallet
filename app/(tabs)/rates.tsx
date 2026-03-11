import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SpringBackground } from '../../src/components/SpringBackground';
import { useWalletStore } from '../../src/store/useWalletStore';

export default function RatesScreen() {
  const isDarkMode = useWalletStore((state) => state.isDarkMode);
  const themeText = isDarkMode ? '#FFF' : '#222';

  return (
    <SpringBackground>
      <View style={styles.container}>
        <Text style={[styles.title, { color: themeText }]}>Курси валют</Text>
        <Text style={{ color: isDarkMode ? '#AAA' : '#666' }}>
          Тут будуть актуальні котирування...
        </Text>
      </View>
    </SpringBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 }
});