import { Theme as NavTheme } from '@react-navigation/native';
import { Theme as AppTheme } from './types';

export const getNavigationTheme = (theme: AppTheme): NavTheme => ({
  dark: theme.dark,
  colors: {
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.error,
  },
  fonts: {
    regular: { fontFamily: theme.design.typography.fontFamily, fontWeight: theme.design.typography.weights.regular },
    medium: { fontFamily: theme.design.typography.fontFamily, fontWeight: theme.design.typography.weights.medium },
    bold: { fontFamily: theme.design.typography.fontFamily, fontWeight: theme.design.typography.weights.bold },
    heavy: { fontFamily: theme.design.typography.fontFamily, fontWeight: theme.design.typography.weights.bold },
  },
});