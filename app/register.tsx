import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useWalletStore } from '../src/store/useWalletStore';

export default function RegisterScreen() {
  const router = useRouter();
  const { register, login, users } = useWalletStore();
  
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = () => {
    const cleanName = name.trim();
    
    if (cleanName.length < 2 || password.length < 4) {
      Alert.alert("Помилка", "Логін мін. 2 символи, пароль мін. 4 символи");
      return;
    }

    const existingUser = users[cleanName];

    if (existingUser) {
      // ЛОГІКА ВХОДУ (якщо юзер вже існує)
      const success = login(cleanName, password);
      if (success) {
        router.replace('/(tabs)' as any);
      } else {
        Alert.alert("Доступ заборонено", "Невірний пароль для цього користувача");
      }
    } else {
      // ЛОГІКА РЕЄСТРАЦІЇ (якщо юзер новий)
      register(cleanName, password);
      router.replace('/(tabs)' as any);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <Text style={styles.title}>Pocket Wallet</Text>
      <Text style={styles.subtitle}>Ввійдіть або створіть новий гаманець</Text>
      
      <View style={styles.form}>
        <TextInput 
          style={styles.input} 
          placeholder="Логін" 
          placeholderTextColor="#999"
          value={name} 
          onChangeText={setName} 
          autoCapitalize="none"
        />
        <TextInput 
          style={styles.input} 
          placeholder="Пароль" 
          placeholderTextColor="#999"
          secureTextEntry 
          value={password} 
          onChangeText={setPassword} 
        />
        
        <TouchableOpacity style={styles.button} onPress={handleAuth}>
          <Text style={styles.buttonText}>Продовжити</Text>
        </TouchableOpacity>
        
        <Text style={styles.hint}>
          * Якщо логін новий, акаунт буде створено автоматично
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', color: '#2f95dc', marginBottom: 5 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 40 },
  form: { width: '100%' },
  input: { backgroundColor: '#f9f9f9', padding: 18, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#eee', color: '#000' },
  button: { backgroundColor: '#2f95dc', padding: 20, borderRadius: 12, alignItems: 'center', marginTop: 10, elevation: 2 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  hint: { fontSize: 12, color: '#aaa', marginTop: 20, textAlign: 'center' }
});