import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { storageService } from '@/core/storage';
import { ThemeMode } from '../types';


export const useThemeConfig = () => {
  const systemColorScheme = useColorScheme();
  const [getStoredMode, setGetStoredMode] = useState<ThemeMode>("system");

  useEffect(() => {
    const loadSavedMode = async () => {
     const mode = await storageService.getItem("user-theme-mode");
      setGetStoredMode((mode as ThemeMode) || "system");
    };

    loadSavedMode();
  }, []);

  const resolveActiveTheme = (mode: ThemeMode): 'light' | 'dark' => {
    if (mode === 'system') {
      return systemColorScheme === 'dark' ? 'dark' : 'light';
    }
    return mode as 'light' | 'dark';
  };

  return { getStoredMode, resolveActiveTheme, systemColorScheme };
};