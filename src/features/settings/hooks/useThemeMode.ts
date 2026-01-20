import { useColorScheme } from 'react-native';
import { storageService } from '@core/storage';

export type ThemeMode = 'light' | 'dark' | 'system';

export const useThemeMode = () => {
  const systemColorScheme = useColorScheme();

  const changeThemeMode = (mode: ThemeMode) => {
    storageService.setItem('user-theme-selection', mode);
  };

  const currentConfig = (storageService.getItem('user-theme-selection') as ThemeMode) || 'system';

  const activeMode = currentConfig === 'system' 
    ? (systemColorScheme || 'light') 
    : currentConfig;

  return {
    currentConfig,
    changeThemeMode,
    activeMode,
  };
};