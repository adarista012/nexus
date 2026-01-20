import { TextStyle } from 'react-native';
import { Theme } from '../themes';

export const typography = (theme: Theme) => {
  const { sizes, weights, fontFamily } = theme.design.typography;
  const { colors } = theme;

  return {
    h1: {
      fontFamily,
      fontSize: sizes.h1,
      fontWeight: weights.bold,
      color: colors.text,
    } as TextStyle,

    h2: {
      fontFamily,
      fontSize: sizes.h2,
      fontWeight: weights.bold,
      color: colors.text,
    } as TextStyle,

    body: {
      fontFamily,
      fontSize: sizes.body,
      fontWeight: weights.regular,
      color: colors.text,
    } as TextStyle,

    caption: {
      fontFamily,
      fontSize: sizes.caption,
      fontWeight: weights.regular,
      color: colors.text,
      opacity: 0.8,
    } as TextStyle,

    bodyBold: {
      fontFamily,
      fontSize: sizes.body,
      fontWeight: weights.bold,
      color: colors.text,
    } as TextStyle,

    error: {
      fontFamily,
      fontSize: sizes.caption,
      fontWeight: weights.medium,
      color: colors.error,
    } as TextStyle,
  };
};


