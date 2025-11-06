import NetInfo from '@react-native-community/netinfo';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { Alert } from 'react-native';
import { processQueue } from '../src/api/offlineQueue';

export default function RootLayout() {
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        Alert.alert('Online', 'Syncing queued requests...');
        processQueue();
      } else {
        Alert.alert('Offline', 'You are offline now.');
      }
    });

    return () => unsubscribe();
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
