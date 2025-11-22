import { useAppTheme } from "../contexts/AppThemeProvider";

export function useThemeVar(token) {
  const { theme } = useAppTheme();

  if (!theme) return null;
  return theme[token] ?? null;
}
