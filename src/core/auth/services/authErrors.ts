import { statusCodes } from '@react-native-google-signin/google-signin';
import i18n from '@/core/i18n';


export const handleAuthError = (error: any): string => {
  if (error.code) {
    switch (error.code) {
      case statusCodes.SIGN_IN_CANCELLED:
        return 'USER_CANCELLED'; 
      case statusCodes.IN_PROGRESS:
        return i18n.t('auth:errors.in_progress');
      case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
        return i18n.t('auth:errors.play_services');
    }
  }

  if (error.message) {
    if (error.message.includes('anonymous accounts are disabled')) {
      return i18n.t('auth:errors.anon_disabled');
    }
    if (error.message.includes('network error')) {
      return i18n.t('auth:errors.network');
    }
  }

  return error.message || i18n.t('auth:errors.unknown');
};