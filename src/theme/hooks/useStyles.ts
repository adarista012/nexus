import { useMemo } from 'react';

import { useTheme } from '../ThemeProvider';
import { Theme } from '../types';

export function useStyles<T>(factory: (theme: Theme) => T): T {
  const { theme } = useTheme();

  return useMemo(() => factory(theme), [factory, theme]);
}