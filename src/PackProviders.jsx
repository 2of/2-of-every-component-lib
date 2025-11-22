import React from "react";
import { TooltipProvider } from "./contexts/ToolTipProvider";
import { DarkModeProvider } from "./contexts/DarkModeProvider";
import { AlertMenuProvider } from "./contexts/AlertMenuProvider";
import { ModalMenuProvider } from "./contexts/ModalProvider";
import { AppThemeProvider } from "./contexts/AppThemeProvider";

// Optional: user can supply partial theme overrides
const userTheme = {
  base: {
    "--border-radius": "4px",
    "--padding-small": "12px",
  },
  light: {
    "--bg": "#FFFAF0",
  },
  dark: {
    "--bg": "#111111",
  },
};

export function TwoOfEveryLib({ children }) {
  return (
    <DarkModeProvider>
      <AppThemeProvider userThemes={userTheme}>
        <AlertMenuProvider>
          <ModalMenuProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </ModalMenuProvider>
        </AlertMenuProvider>
      </AppThemeProvider>
    </DarkModeProvider>
  );
}
