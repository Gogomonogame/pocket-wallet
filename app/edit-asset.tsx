import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useWalletStore } from '../src/store/useWalletStore';

export default function EditAssetScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // Отримуємо ID активу з параметрів посилання

  // Отримуємо дані та функції зі стору
  const assets = useWalletStore((state) => state.getUserAssets());
  const updateAsset = useWalletStore((state) => state.updateAsset);

  // Локальні стани для полів вводу
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('UAH');

  // Завантажуємо дані активу при відкритті екрана
  useEffect(() => {
    const assetToEdit = assets.find((a: any) => a.id === id);
    if (assetToEdit) {
      setName(assetToEdit.name);
      setAmount(assetToEdit.amount.toString());
      setCurrency(assetToEdit.currency);
    } else {
      Alert.alert("Помилка", "Актив не знайдено");
      router.back();
    }
  }, [id, assets]);

  const handleSave = () => {
    if (!name.trim() || !amount.trim()) {
      Alert.alert("Помилка", "Будь ласка, заповніть усі поля");
      return;
    }

    const updatedData = {
      id,
      name: name.trim(),
      amount: parseFloat(amount.replace(',', '.')), // Обробка коми як крапки
      currency,
    };

    try {
      updateAsset(updatedData);
      router.back(); // Повертаємося назад на головний екран
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося оновити дані");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.form}>
          <Text style={styles.label}>Назва (напр. Готівка або Картка)</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Введіть назву"
          />

          <Text style={styles.label}>Сума</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="0.00"
          />

          <Text style={styles.label}>Валюта</Text>
          <View style={styles.currencyContainer}>
            {['UAH', 'USD', 'EUR'].map((cur) => (
              <TouchableOpacity
                key={cur}
                style={[
                  styles.currencyButton,
                  currency === cur && styles.currencyButtonActive
                ]}
                onPress={() => setCurrency(cur)}
              >
                <Text style={[
                  styles.currencyText,
                  currency === cur && styles.currencyTextActive
                ]}>{cur}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Ionicons name="checkmark-circle-outline" size={24} color="white" />
            <Text style={styles.saveButtonText}>Зберегти зміни</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
            <Text style={styles.cancelButtonText}>Скасувати</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
  },
  form: {
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 20,
  },
  currencyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  currencyButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  currencyButtonActive: {
    backgroundColor: '#2f95dc',
    borderColor: '#2f95dc',
  },
  currencyText: {
    fontWeight: '600',
    color: '#444',
  },
  currencyTextActive: {
    color: '#fff',
  },
  saveButton: {
    backgroundColor: '#28a745',
    flexDirection: 'row',
    padding: 18,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  cancelButton: {
    padding: 15,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#888',
    fontSize: 16,
  },
});