import { useState } from "react";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { authService } from "@/core/auth";

export const useLogin = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<"google" | "anonymous" | null>(null);

  const handleGoogleLogin = async () => {
    setLoading("google");
    try {
      await authService.signInWithGoogle();
    } catch (error: any) {
      if (error.code !== "SIGN_IN_CANCELLED") {
        Alert.alert(`${t("auth:error_title")} :`, error.message);
      }
    } finally {
      setLoading(null);
    }
  };

  const handleAnonymousLogin = async () => {
    setLoading("anonymous");
    try {
      await authService.signInAnonymously();
    } catch (error: any) {
      Alert.alert(`${t("auth:error_title")} :`, error.message);
    } finally {
      setLoading(null);
    }
  };

  return { loading, handleGoogleLogin, handleAnonymousLogin };
};
