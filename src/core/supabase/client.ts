import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { storageService } from '@/core/storage'; 
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@env';

const supabaseStorageAdapter = {
  getItem: async (key: string) => { 
    const value = await storageService.getItem(key); 
    return value; 
  },
  setItem: async (key: string, value: string) => {
    await storageService.setItem(key, value);
  },
  removeItem: (key: string) => {
    storageService.removeItem(key);
  },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: supabaseStorageAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});