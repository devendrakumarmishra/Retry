// src/hooks/useNetworkStatus.ts
import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

export const useNetworkStatus = () => {
  const [isConnected, setIsConnected] = useState<boolean>(true);

  useEffect(() => {
    // Initial fetch
    NetInfo.fetch().then(state => {
      setIsConnected(state.isInternetReachable ?? state.isConnected ?? false);
      console.log('Initial NetInfo state:', state);
    });

    // Live listener
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log('Network state changed:', state);
      setIsConnected(state.isInternetReachable ?? state.isConnected ?? false);
    });

    return () => unsubscribe();
  }, []);

  return isConnected;
};
