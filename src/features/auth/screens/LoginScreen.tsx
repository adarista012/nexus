import React from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

import { typography, useStyles, useTheme } from "@/theme";

import { styles } from "./LoginScreen.styles";
import { useLogin } from "@/core/auth/hooks/useLogin";

export const LoginScreen = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { colors } = theme;

  const { loading, handleGoogleLogin, handleAnonymousLogin } = useLogin();

  const text = useStyles(typography);

  const view = styles.center;
  const container = {
    ...styles.container,
    ...{ backgroundColor: colors.background },
  };
  const googleButtonContainer = styles.googleButtonContainer;

  const h1 = { ...text.h1, ...styles.title };
  const subtitle = { ...text.body, ...styles.subtitle };

  const googleButton = { ...text.body, ...styles.googleTextButton };
  const guestButton = { ...text.caption, ...styles.guestButton };

  return (
    <View style={view}>
      <View style={container}>
        <Text style={h1}>{t("auth:login_title")}</Text>
        <Text style={subtitle}>{t("auth:login_subtitle")}</Text>
        <View style={googleButtonContainer}>
          <TouchableOpacity
            onPress={handleGoogleLogin}
            disabled={!!loading}
            style={styles.googleButton}
            activeOpacity={0.7}
          >
            {loading === "google" ? (
              <ActivityIndicator />
            ) : (
              <Text style={googleButton}>Continuar con Google</Text>
            )}
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={handleAnonymousLogin}
          disabled={!!loading}
          activeOpacity={0.7}
        >
          {loading === "anonymous" ? (
            <ActivityIndicator />
          ) : (
            <Text style={guestButton}>{t("auth:guest_button")}</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};
