import { lightTheme } from "./themes";

export type Theme = typeof lightTheme;

export type ThemeMode = "light" | "dark" | "system";

export interface ThemeContextType {
  theme: Theme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
}