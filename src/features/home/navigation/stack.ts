import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '@features/home/screens/HomeScreen';

export const HomeStack = createNativeStackNavigator({
  screenOptions: {
    headerShown: false,
  },
  screens: {
    Home: HomeScreen,
  }
});