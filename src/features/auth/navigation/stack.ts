import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

export const AuthStack = createNativeStackNavigator({
    screenOptions: {
        headerShown: false,
    },
    screens: {
        Login: {
            screen: LoginScreen,
            linking: {
            path: "login",
            },
        },
        Register: {
            screen: RegisterScreen,
            linking: {
            path: "register",
            },
        },
    },
});
