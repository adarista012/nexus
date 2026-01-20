import { GuestStackParamList } from '@/features/guest/navigation/type';
import { AuthStackParamList } from '@features/auth/navigation/types';
import { HomeStackParamList } from '@features/home/navigation/type';
import { NavigatorScreenParams } from '@react-navigation/native';


export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<HomeStackParamList>;
  Guest: NavigatorScreenParams<GuestStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}