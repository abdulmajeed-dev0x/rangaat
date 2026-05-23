export interface ThemeColors {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  background: string;
  onBackground: string;
  surface: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  outline: string;
  error: string;
  onError: string;
  disabled: string;
  onDisabled: string;
}

export interface ThemeTypography {
  h1: { fontSize: number; fontWeight: string; lineHeight: number };
  h2: { fontSize: number; fontWeight: string; lineHeight: number };
  h3: { fontSize: number; fontWeight: string; lineHeight: number };
  bodyLarge: { fontSize: number; fontWeight: string; lineHeight: number };
  bodyMedium: { fontSize: number; fontWeight: string; lineHeight: number };
  bodySmall: { fontSize: number; fontWeight: string; lineHeight: number };
  labelLarge: { fontSize: number; fontWeight: string; lineHeight: number; letterSpacing: number };
  labelMedium: { fontSize: number; fontWeight: string; lineHeight: number; letterSpacing: number };
  labelSmall: { fontSize: number; fontWeight: string; lineHeight: number; letterSpacing: number };
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface ThemeShapes {
  extraSmall: number;
  small: number;
  medium: number;
  large: number;
  extraLarge: number;
  pill: number;
}

export interface RangaatTheme {
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  shapes: ThemeShapes;
  isDark: boolean;
}
