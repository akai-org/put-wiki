import { createContext } from 'react';

export type Theme = 'light' | 'dark' | 'high-contrast';

export const themeOptions: { value: Theme; label: string }[] = [
  { value: 'light', label: 'Jasny' },
  { value: 'dark', label: 'Ciemny' },
  { value: 'high-contrast', label: 'Wysoki kontrast' },
];

export function isTheme(value: string): value is Theme {
  return themeOptions.some((option) => option.value === value);
}

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  isLight: boolean;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
