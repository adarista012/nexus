import authErrorsEn from '@core/auth/locales/en.json';
import authErrorsEs from '@core/auth/locales/es.json';
import authEn from '@features/auth/locales/en.json';
import authEs from '@features/auth/locales/es.json';
import homeEn from '@features/home/locales/en.json';
import homeEs from '@features/home/locales/es.json';

export const resources = {
  en: {
    auth: { ...authEn , ...authErrorsEn },
    home: homeEn,
  },
  es: {
    auth: { ...authEs , ...authErrorsEs },
    home: homeEs,
  },
} as const;