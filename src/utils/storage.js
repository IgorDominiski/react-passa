import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Wrapper para usar localStorage na web e AsyncStorage no mobile
export const storage = {
  async getItem(key) {
    if (Platform.OS === 'web') {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        console.error('Erro ao ler do localStorage:', error);
        return null;
      }
    }
    return await AsyncStorage.getItem(key);
  },

  async setItem(key, value) {
    if (Platform.OS === 'web') {
      try {
        window.localStorage.setItem(key, value);
        return;
      } catch (error) {
        console.error('Erro ao escrever no localStorage:', error);
        throw error;
      }
    }
    return await AsyncStorage.setItem(key, value);
  },

  async removeItem(key) {
    if (Platform.OS === 'web') {
      try {
        window.localStorage.removeItem(key);
        return;
      } catch (error) {
        console.error('Erro ao remover do localStorage:', error);
        throw error;
      }
    }
    return await AsyncStorage.removeItem(key);
  },
};

