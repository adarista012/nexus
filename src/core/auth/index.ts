import { GoogleSignin } from '@react-native-google-signin/google-signin';

import { Session, AuthResponse, Subscription } from '@supabase/supabase-js';

import { handleAuthError } from './services/authErrors';
import { supabase } from '../supabase/client';
import { queryClient } from '../api/queryClient';




export const authService = {
  
  async getCurrentSession(): Promise<Session | null> {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) {
      return null;
    }
    return session;
  },

  subscribeToAuthChanges(callback: (session: Session | null) => void): Subscription {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        callback(session);
      }
    );
    return subscription;
  },

async signInWithGoogle() {
    try {
      await GoogleSignin.hasPlayServices();
      
      const userInfo = await GoogleSignin.signIn();
      
      const idToken = userInfo.data?.idToken;
      
      if (!idToken) {
        throw new Error('No ID Token present');
      }

      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: idToken,
      });

      if (error) throw error;
      return data;
    } catch (error: any) {
      const message = handleAuthError(error);
      
      if (message !== 'USER_CANCELLED') {
         console.error('[AuthService] Google Error:', error);
      }
      throw new Error(message);
    }
  },

  async signInAnonymously(): Promise<AuthResponse> {
    try {
      const response = await supabase.auth.signInAnonymously();
      if (response.error) throw response.error;
      return response;
    } catch (error: any) {
      const message = handleAuthError(error);
      throw new Error(message);
    }
  },


  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();
    queryClient.clear();
    
    if (error) throw error;
  },


  isGuest(session: Session | null): boolean {
    return !!session?.user?.is_anonymous;
  }
};