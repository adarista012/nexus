import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createStaticNavigation } from "@react-navigation/native";

import { getNavigationTheme, useTheme } from "@/theme";
import { AppStack, AuthenticationStack, linking } from "@/navigation";
import { useAuth } from "@/core/auth/hooks/useAuth";

export const RootNavigator = () => {
  const { session, isLoading, isAnonymous } = useAuth();

  const RootStack = createNativeStackNavigator({
    screenOptions: {
      headerShown: false,
    },
    screens: {
      ...(!session ? { Auth: AuthenticationStack } : { App: AppStack }),
    },
  });

  const Navigation = createStaticNavigation(RootStack);
  const { theme } = useTheme();
  return (
    <Navigation
      linking={linking}
      fallback={<Text>Loading...</Text>}
      theme={getNavigationTheme(theme)}
    />
  );
};
