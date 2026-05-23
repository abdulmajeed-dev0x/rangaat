import { useThemeContext } from '../theme/ThemeProvider';
import type { RangaatTheme } from '../theme/types';

export const useTheme = (): RangaatTheme => {
  const { theme } = useThemeContext();
  return theme;
};

export const useThemeActions = () => {
  const { setTheme, toggleTheme } = useThemeContext();
  return { setTheme, toggleTheme };
};
