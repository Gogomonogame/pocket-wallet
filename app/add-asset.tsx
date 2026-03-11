import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useWalletStore } from '../src/store/useWalletStore';

export default function AddAssetScreen() {
  const router = useRouter();
  const addAsset = useWalletStore((state: any) => state.addAsset);
  const [selectedCurrency, setSelectedCurrency] = useState<'UAH' | 'USD' | 'EUR'>('UAH');

  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: '', amount: '' }
  });

  const onSubmit = (data: any) => {
    addAsset({
      id: Math.random().toString(),
      name: data.name,
      amount: parseFloat(data.amount),
      currency: selectedCurrency,
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Назва (напр. Картка Приват)</Text>
      <Controller
        control={control}
        rules={{ required: true }}
        render={({ field: { onChange, value } }) => (
          <TextInput 
            style={styles.input} 
            onChangeText={onChange} 
            value={value} 
            placeholder="Введіть назву" 
          />
        )}
        name="name"
      />
      {errors.name && <Text style={styles.error}>Це поле обов'язкове</Text>}

      <Text style={styles.label}>Сума</Text>
      <Controller
        control={control}
        rules={{ required: true, pattern: /^\d+(\.\d+)?$/ }}
        render={({ field: { onChange, value } }) => (
          <TextInput 
            style={styles.input} 
            onChangeText={onChange} 
            value={value} 
            placeholder="0.00" 
            keyboardType="numeric" 
          />
        )}
        name="amount"
      />
      {errors.amount && <Text style={styles.error}>Введіть число</Text>}

      <Text style={styles.label}>Валюта</Text>
      <View style={styles.currencyContainer}>
        {(['UAH', 'USD', 'EUR'] as const).map((curr) => (
          <TouchableOpacity 
            key={curr} 
            onPress={() => setSelectedCurrency(curr)}
            style={[styles.currencyBtn, selectedCurrency === curr && styles.activeBtn]}
          >
            <Text style={[styles.currencyText, selectedCurrency === curr && styles.activeText]}>{curr}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Зберегти</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' },
  label: { fontSize: 16, marginBottom: 5, fontWeight: 'bold', color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 15 },
  currencyContainer: { flexDirection: 'row', marginBottom: 25 },
  currencyBtn: { flex: 1, padding: 12, borderWidth: 1, borderColor: '#ccc', alignItems: 'center', borderRadius: 8, marginRight: 5 },
  activeBtn: { backgroundColor: '#2f95dc', borderColor: '#2f95dc' },
  currencyText: { fontWeight: '500', color: '#666' },
  activeText: { color: 'white' },
  button: { backgroundColor: '#2f95dc', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  error: { color: 'red', marginBottom: 10, fontSize: 12 }
});