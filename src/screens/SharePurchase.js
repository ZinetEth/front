// screens/SharePurchase.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '/services/api.js';
import { globalStyles } from '../styles/globalStyles';

export default function SharePurchase() {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('telebirr');

  const handlePurchase = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      await api.post(
        '/shares/purchase/',
        { amount, payment_method: method },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Alert.alert('Share purchase request submitted');
    } catch (err) {
      Alert.alert(
        'Purchase failed',
        err?.response?.data?.message || 'Try again'
      );
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Buy Shares</Text>

      <TextInput
        placeholder="Amount in ETB"
        style={globalStyles.input}
        value={amount}
        keyboardType="numeric"
        onChangeText={setAmount}
      />

      <Text style={globalStyles.text}>Select Payment Method:</Text>
      <Button title="Use Telebirr" onPress={() => setMethod('telebirr')} />
      <Button title="Use CBE" onPress={() => setMethod('cbe')} />

      <View style={globalStyles.button}>
        <Button title="Buy Now" onPress={handlePurchase} />
      </View>
    </View>
  );
}
