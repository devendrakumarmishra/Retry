import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import api from './api';

const QUEUE_KEY = 'offline_queue';

export const queueRequest = async (method: string, url: string, data?: any) => {
  const queue = JSON.parse((await AsyncStorage.getItem(QUEUE_KEY)) || '[]');
  queue.push({ method, url, data });
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  console.log('Request queued:', { method, url, data });
};

export const processQueue = async () => {
  const queue = JSON.parse((await AsyncStorage.getItem(QUEUE_KEY)) || '[]');

  for (const req of queue) {
    try {
      console.log('Retrying queued request:', req.url);
      await api.request({ method: req.method, url: req.url, data: req.data });
    } catch (err) {
      console.log('Still failing:', req.url);
      return; // stop processing if still failing
    }
  }

  await AsyncStorage.removeItem(QUEUE_KEY);
  console.log('✅ All queued requests synced.');
};

// Automatically trigger when back online
NetInfo.addEventListener(state => {
  if (state.isConnected) {
    processQueue();
  }
});
