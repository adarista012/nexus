import { authLinkingConfig } from '@features/auth/navigation/linking';
import { homeLinkingConfig } from '@features/home/navigation/linking';
import {  RootStackParamList } from '@navigation/types';
import { LinkingOptions } from '@react-navigation/native';
import { InviteeStack } from './stacks';
import { Screen } from 'react-native-screens';
import { guestinkingConfig } from '@/features/guest/navigation/linking';

const config = {
    screens: {
      Auth: {
        path: 'auth', 
        screens: { ...authLinkingConfig.screens }
      },  
      App: {
        path: 'app',
        screens: {
          ...homeLinkingConfig.screens,
        },
      },
      Guest: {
        path: 'guest',
        Screens: { ...guestinkingConfig.screens }
      }
    },
};

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['waitressapp://', 'https://waitress.com'],
  config: config
};

