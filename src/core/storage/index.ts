import { MMKVLoader } from 'react-native-mmkv-storage';

const storage = new MMKVLoader().initialize();

export const storageService = {
  getItem: async (key: string) => await storage.getStringAsync(key),
  setItem: async (key: string, value: string) => await storage.setStringAsync(key, value),
  removeItem: (key: string) => storage.removeItem(key),
  clearStore:  () => storage.clearStore(),
};