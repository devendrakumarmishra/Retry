import React from 'react';
import { Alert, Button, Text, View } from 'react-native';
import { useNetworkStatus } from '../hooks/useNetworkStatus';
import api from '../src/api/api';
import { queueRequest } from '../src/api/offlineQueue';

export default function HomeScreen() {
  const isConnected = useNetworkStatus();

  const createPost = async () => {
    const postData = {
      title: 'Offline Test',
      body: 'Testing offline queue in Expo!',
      userId: 1,
    };

    console.log('isConnected:', isConnected);

    // If still null (initial), wait a moment
    if (isConnected === null) {
      Alert.alert('Checking...', 'Network status not ready yet.');
      return;
    }

    if (!isConnected) {
      console.log('Offline mode — queueing request');
      await queueRequest('post', '/posts', postData);
      Alert.alert('Offline', 'Request saved locally.');
      return;
    }

    try {
      console.log('Sending post request online...');
      const res = await api.post('/posts', postData);
      console.log('Response:', res.data);
      Alert.alert('Success', 'Post created successfully!');
    } catch (err) {
      console.error('API error:', err);
      Alert.alert('Error', 'Failed to create post');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>
        {isConnected === null
          ? 'Detecting network...'
          : isConnected
          ? '🟢 Online'
          : '🔴 Offline'}
      </Text>
      <Button title="Create Post" onPress={createPost} />
    </View>
  );
}
