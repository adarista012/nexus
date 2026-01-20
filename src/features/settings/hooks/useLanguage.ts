import { useTranslation } from 'react-i18next';
import { storageService } from '@core/storage';

export const useLanguage = () => {
  const { i18n } = useTranslation();

  const getSystemLanguage = () => {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    return locale.split(/[-_]/)[0] || 'en';
  };

  const changeLanguage = (type: 'en' | 'es' | 'system') => {
    storageService.setItem('user-language-selection', type);
    
    if (type === 'system') {
      i18n.changeLanguage(getSystemLanguage());
    } else {
      i18n.changeLanguage(type);
    }
  };

  return {
    currentConfig: storageService.getItem('user-language-selection') || 'system',
    changeLanguage,
    activeLanguage: i18n.language 
  };
};