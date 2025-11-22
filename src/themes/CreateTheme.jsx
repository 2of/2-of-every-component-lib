import React, { createContext, useContext, useMemo } from "react";
import { ThemeInjector } from "./ThemeInjector";
import {
  defaultBaseTheme,
  defaultLightTheme,
  defaultDarkTheme,
} from "./defaultThemes";

const AppThemeContext = createContext();

export const AppThemeProvider = ({
  children,
  userThemes = {}, // { base, light, dark }
  mode = "light",
}) => {
  // Merge user themes with defaults
  const baseTheme = mergeTheme(defaultBaseTheme, userThemes.base);
  const lightTheme = mergeTheme(defaultLightTheme, userThemes.light);
  const darkTheme = mergeTheme(defaultDarkTheme, userThemes.dark);

  // Select active theme
  const activeTheme = useMemo(() => {
    return mode === "dark"
      ? { ...baseTheme, ...darkTheme }
      : { ...baseTheme, ...lightTheme };
  }, [baseTheme, lightTheme, darkTheme, mode]);

  return (
    <AppThemeContext.Provider value={{ theme: activeTheme, mode }}>
      <ThemeInjector theme={activeTheme} />
      {children}
    </AppThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error("useAppTheme must be inside AppThemeProvider");
  return ctx;
};
