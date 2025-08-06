import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, ScrollView } from 'react-native';
import styles from '../styles'; // Centralized styles
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../../services/api';


const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const response = await fetch(
          'https://your-api-url.com/api/dashboard/',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        } else {
          console.error('Failed to fetch dashboard data');
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#620000" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.centered}>
      <Text style={styles.title}>Welcome to Your Dashboard</Text>
      {userData ? (
        <View style={styles.card}>
          <Text style={styles.label}>Full Name:</Text>
          <Text>{userData.full_name}</Text>

          <Text style={styles.label}>Phone Number:</Text>
          <Text>{userData.phone_number}</Text>

          <Text style={styles.label}>Total Shares:</Text>
          <Text>{userData.total_shares}</Text>

          <Text style={styles.label}>Current Tier:</Text>
          <Text>{userData.mlm_tier}</Text>
        </View>
      ) : (
        <Text>No user data available.</Text>
      )}
    </ScrollView>
  );
};

export default Dashboard;
