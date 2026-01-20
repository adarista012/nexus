import { createNativeStackNavigator } from '@react-navigation/native-stack';

export const GuestStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {}
});