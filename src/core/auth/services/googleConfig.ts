import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_WEB_CLIENT_ID, GID_IOS_CLIENT_ID } from '@env';

export const initGoogleAuth = () => {
  GoogleSignin.configure({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    iosClientId: GID_IOS_CLIENT_ID,
    offlineAccess: true,
  });
};

