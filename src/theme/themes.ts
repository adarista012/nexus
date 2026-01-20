import { designTokens } from './constants/designTokens';
import { palette } from './constants/palette';

export const lightTheme = {
  dark: false,
  colors: {
    primary: palette.primary,
    background: palette.white,
    surface: palette.gray100,
    text: palette.black,
    border: palette.gray200,
    error: palette.error,
  },
  design: designTokens,
};

export const darkTheme: typeof lightTheme = {
  dark: true,
  colors: {
    primary: palette.secondary,
    background: palette.gray800,
    surface: palette.gray900,
    text: palette.white,
    border: palette.gray700,
    error: palette.error,
  },
  design: designTokens,
};

export type Theme = typeof lightTheme;