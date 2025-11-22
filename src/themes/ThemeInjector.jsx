// ThemeInjector.js
import { useEffect } from "react";

export function ThemeInjector({ theme }) {
  useEffect(() => {
    for (const key in theme) {
      document.documentElement.style.setProperty(key, theme[key]);
    }
  }, [theme]);

  return null; // no UI
}
