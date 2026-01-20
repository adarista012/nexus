import * as RNLocalize from "react-native-localize";

import i18n, { LanguageDetectorAsyncModule } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { storageService } from '@core/storage';

import { resources } from './resources';


const getSystemLanguage = () => {
  const bestLanguage = RNLocalize.findBestLanguageTag(['en', 'es']);

  const deviceLanguage = bestLanguage?.languageTag || 'en';

  return deviceLanguage;
};

const languageDetector: LanguageDetectorAsyncModule = {
  type: 'languageDetector',
  async: true,
  detect: async (): Promise<string>  => {
      try {
        const config = await storageService.getItem('user-language-selection');
        
        if (!config || config === 'system') {

          return getSystemLanguage() || 'en';
        } 

        return config;
      } catch (error) {
        console.error('Error detectando idioma:', error);
        return 'en';
      }
   
  },
  init: () => {},
  cacheUserLanguage: async (lng: string) => {
    await storageService.setItem('user-language-selection', lng);
  },
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    ns: Object.keys(resources.en),
    defaultNS: 'common',
    react: {
      useSuspense: false,
    },
  });

export default i18n;