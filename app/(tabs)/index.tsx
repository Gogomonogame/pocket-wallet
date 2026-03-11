import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SpringBackground } from '../../src/components/SpringBackground';
import { useWalletStore } from '../../src/store/useWalletStore';

export default function HomeScreen() {
  const router = useRouter();
  const { isDarkMode, toggleTheme, getUserAssets, deleteAsset, currentUser } = useWalletStore();
  const assets = getUserAssets();
  const [rates, setRates] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { 
    fetch('https://open.er-api.com/v6/latest/UAH')
      .then(res => res.json()).then(data => setRates(data.rates))
      .finally(() => setLoading(false));
  }, []);

  const totalUAH = assets.reduce((sum, a) => {
    const amt = Number(a.amount);
    if (a.currency === 'UAH') return sum + amt;
    return sum + (rates ? (amt / rates[a.currency]) : amt);
  }, 0);

  const themeText = isDarkMode ? '#FFF' : '#222';

  return (
    <SpringBackground>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <View style={styles.container}>
        <View style={styles.topRow}>
          <Text style={[styles.welcome, { color: themeText }]}>Привіт, {currentUser} 🌸</Text>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
            <Ionicons name={isDarkMode ? "sunny" : "moon"} size={24} color={isDarkMode ? "#FFD60A" : "#2f95dc"} />
          </TouchableOpacity>
        </View>

        <View style={styles.balanceBox}>
          <Text style={{ color: isDarkMode ? '#AAA' : '#666' }}>Загальний баланс</Text>
          <Text style={[styles.balanceVal, { color: themeText }]}>{totalUAH.toFixed(2)} UAH</Text>
        </View>

        <FlatList
          data={assets}
          renderItem={({ item }) => (
            <LinearGradient colors={isDarkMode ? ['#2c2c2e', '#1c1c1e'] : ['#fff', '#f9f9f9']} style={styles.card}>
              <View>
                <Text style={{ color: isDarkMode ? '#888' : '#999', fontSize: 12 }}>{item.name}</Text>
                <Text style={{ color: themeText, fontSize: 18, fontWeight: 'bold' }}>{item.amount} {item.currency}</Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 15 }}>
                <TouchableOpacity onPress={() => router.push({ pathname: '/edit-asset', params: { id: item.id } } as any)}>
                  <Ionicons name="create-outline" size={22} color="#2f95dc" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteAsset(item.id)}>
                  <Ionicons name="trash-outline" size={22} color="#ff4444" />
                </TouchableOpacity>
              </View>
            </LinearGradient>
          )}
          ListEmptyComponent={<Text style={styles.empty}>Натисніть +, щоб додати активи</Text>}
        />

        <TouchableOpacity style={styles.fab} onPress={() => router.push('/add-asset' as any)}>
          <LinearGradient colors={['#2f95dc', '#1a73e8']} style={styles.fabGradient}>
            <Ionicons name="add" size={30} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SpringBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 50, marginBottom: 20 },
  welcome: { fontSize: 22, fontWeight: 'bold' },
  themeBtn: { padding: 8, borderRadius: 12, backgroundColor: 'rgba(150,150,150,0.1)' },
  balanceBox: { marginBottom: 30 },
  balanceVal: { fontSize: 38, fontWeight: 'bold' },
  card: { padding: 20, borderRadius: 20, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
  empty: { textAlign: 'center', marginTop: 100, color: '#999' },
  fab: { position: 'absolute', bottom: 30, right: 20 },
  fabGradient: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }
});