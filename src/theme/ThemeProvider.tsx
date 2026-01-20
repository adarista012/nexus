import { createContext, useContext, useMemo, useState } from "react";

import { storageService } from "@/core/storage";

import { ThemeContextType, ThemeMode, ThemeProviderProps } from "./types";
import { darkTheme, lightTheme } from "./themes";
import { useThemeConfig } from "./hooks/useThemeConfig";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { getStoredMode, resolveActiveTheme, systemColorScheme } =
    useThemeConfig();
  const [mode, setModeState] = useState<ThemeMode>(getStoredMode);

  const theme = useMemo(() => {
    const active = resolveActiveTheme(mode);
    return active === "dark" ? darkTheme : lightTheme;
  }, [mode, systemColorScheme]);

  const setMode = (newMode: ThemeMode) => {
    storageService.setItem("user-theme-mode", newMode);
    setModeState(newMode);
  };

  return (
    <ThemeContext.Provider value={{ theme, mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
