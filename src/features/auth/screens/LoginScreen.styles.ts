import { StyleSheet } from "react-native";

import { designTokens } from "@/theme/constants/designTokens";
import { palette } from "@/theme/constants/palette";

export const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: palette.gray100,
  },
  container: {
    borderRadius: designTokens.borders.radius.l,
    height: `${designTokens.spacing.m * 2}%`,
    margin: designTokens.spacing.l,
    padding: designTokens.spacing.l,
    borderColor: palette.gray200,
    borderWidth: 1,
    elevation: designTokens.spacing.s,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: designTokens.borders.radius.s,
  },
  googleButtonContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    marginBottom: designTokens.spacing.m,
    alignSelf: "center",
  },
  subtitle: {
    textAlign: "center",
  },
  googleButton: {
    alignItems: "center",
    backgroundColor: palette.white,
    borderColor: palette.gray200,
    borderRadius: designTokens.borders.radius.m,
    borderWidth: 1,
    elevation: designTokens.spacing.s,
    height: designTokens.spacing.l * 2,
    justifyContent: "center",
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: designTokens.borders.radius.s,
  },
  googleTextButton: {
    color: palette.gray900,
    fontWeight: designTokens.typography.weights.bold,
  },
  guestButton: { alignSelf: "center" },
});
