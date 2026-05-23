import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { RangaatTheme } from './types';
import { lightTheme, darkTheme } from './defaultTheme';

interface ThemeContextValue {
  theme: RangaatTheme;
  setTheme: (theme: RangaatTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: RangaatTheme;
  useSystemTheme?: boolean; // In a full implementation, you'd listen to Appearance.getColorScheme()
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme = lightTheme,
}) => {
  const [theme, setTheme] = useState<RangaatTheme>(initialTheme);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme.isDark ? lightTheme : darkTheme));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};
