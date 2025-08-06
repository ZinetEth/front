// screens/KYC.js
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '/services/api';

import { globalStyles } from '../styles/globalStyles';

export default function KYC() {
  const [fullName, setFullName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [address, setAddress] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchKYC = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const res = await api.get('/kyc/profile/', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data) {
        setFullName(res.data.full_name);
        setNationalId(res.data.national_id);
        setAddress(res.data.address);
        setIsUpdating(true);
      }
    } catch {
      // no existing KYC found, keep blank form
    }
  };

  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const payload = { full_name: fullName, national_id: nationalId, address };

      const url = isUpdating ? '/kyc/update/' : '/kyc/create/';
      const method = isUpdating ? api.put : api.post;

      await method(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Alert.alert('KYC submitted successfully');
    } catch (err) {
      Alert.alert('Failed to submit KYC');
    }
  };

  useEffect(() => {
    fetchKYC();
  }, []);

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>
        {isUpdating ? 'Update KYC' : 'Submit KYC'}
      </Text>

      <TextInput
        placeholder="Full Name"
        style={globalStyles.input}
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        placeholder="National ID"
        style={globalStyles.input}
        value={nationalId}
        onChangeText={setNationalId}
      />
      <TextInput
        placeholder="Address"
        style={globalStyles.input}
        value={address}
        onChangeText={setAddress}
      />

      <Button
        title={isUpdating ? 'Update KYC' : 'Submit KYC'}
        onPress={handleSubmit}
      />
    </View>
  );
}
