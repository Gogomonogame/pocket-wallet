import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SpringBackground } from '../../src/components/SpringBackground';
import { useWalletStore } from '../../src/store/useWalletStore';

export default function ProfileScreen() {
  const { isDarkMode, logout, currentUser } = useWalletStore();
  const themeText = isDarkMode ? '#FFF' : '#222';

  return (
    <SpringBackground>
      <View style={styles.container}>
        <Text style={[styles.title, { color: themeText }]}>Профіль</Text>
        <View style={[styles.infoCard, { backgroundColor: isDarkMode ? '#1c1c1e' : '#fff' }]}>
          <Text style={{ color: isDarkMode ? '#AAA' : '#666' }}>Користувач</Text>
          <Text style={[styles.name, { color: themeText }]}>{currentUser}</Text>
        </View>
        
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Вийти з акаунта</Text>
        </TouchableOpacity>
      </View>
    </SpringBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  infoCard: { padding: 20, borderRadius: 20, marginBottom: 30 },
  name: { fontSize: 20, fontWeight: 'bold' },
  logoutBtn: { backgroundColor: '#ff4444', padding: 15, borderRadius: 15, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: 'bold' }
});