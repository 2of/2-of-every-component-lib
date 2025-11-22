import React, { createContext, useContext, useMemo, useCallback } from "react";
import { ThemeInjector } from "../themes/ThemeInjector";
import {
  defaultBaseTheme,
  defaultLightTheme,
  defaultDarkTheme,
} from "../themes/defaultThemes";

const AppThemeContext = createContext();

export const AppThemeProvider = ({
  children,
  userThemes = {}, // { base, light, dark, variants? }
  mode = "light",   // "light", "dark", or custom theme key
  variant = null,   // optional variant like navVisible, hiddenNav
}) => {
  // Merge defaults with user overrides
  const baseTheme = { ...defaultBaseTheme, ...(userThemes.base || {}) };
  const lightTheme = { ...defaultLightTheme, ...(userThemes.light || {}) };
  const darkTheme = { ...defaultDarkTheme, ...(userThemes.dark || {}) };
  const variants = { ...(userThemes.variants || {}) };

  const activeTheme = useMemo(() => {
    let selectedTheme = mode === "dark" ? darkTheme : lightTheme;

    // support fully custom theme keys
    if (mode !== "light" && mode !== "dark" && userThemes[mode + "Theme"]) {
      selectedTheme = userThemes[mode + "Theme"];
    }

    // merge base + selected theme + optional variant
    return {
      ...baseTheme,
      ...selectedTheme,
      ...(variant ? variants[variant] || {} : {}),
    };
  }, [baseTheme, lightTheme, darkTheme, variants, userThemes, mode, variant]);

  const getColor = useCallback(
    (token) => activeTheme[token] || null,
    [activeTheme]
  );

  const contextValue = useMemo(
    () => ({ theme: activeTheme, getColor, mode }),
    [activeTheme, getColor, mode]
  );

  return (
    <AppThemeContext.Provider value={contextValue}>
      <ThemeInjector theme={activeTheme} />
      {children}
    </AppThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error("useAppTheme must be used within AppThemeProvider");
  return ctx;
};
