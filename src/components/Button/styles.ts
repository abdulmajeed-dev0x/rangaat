import { StyleSheet } from 'react-native';
import type { RangaatTheme } from '../../theme/types';
import type { ButtonSize, ButtonVariant } from './types';

export const getButtonStyles = (
  theme: RangaatTheme,
  variant: ButtonVariant,
  size: ButtonSize,
  isPressed: boolean,
  isDisabled: boolean,
  customColor?: string
) => {
  const { colors, spacing, shapes, typography } = theme;

  // 1. Determine base colors based on variant
  let backgroundColor = 'transparent';
  let textColor = colors.primary;
  let borderColor = 'transparent';
  let elevation = 0;

  switch (variant) {
    case 'filled':
      backgroundColor = customColor || colors.primary;
      textColor = colors.onPrimary;
      break;
    case 'tonal':
      backgroundColor = colors.secondaryContainer;
      textColor = colors.onSecondaryContainer;
      break;
    case 'elevated':
      backgroundColor = colors.surface;
      textColor = colors.primary;
      elevation = isPressed ? 2 : 4; // Shadow
      break;
    case 'outlined':
      borderColor = colors.outline;
      textColor = customColor || colors.primary;
      break;
    case 'text':
      textColor = customColor || colors.primary;
      break;
  }

  // 2. Handle disabled state (Material Design 3 specs usually apply opacity or specific disabled colors)
  if (isDisabled) {
    if (variant === 'filled' || variant === 'tonal' || variant === 'elevated') {
      backgroundColor = colors.disabled;
      textColor = colors.onDisabled;
      elevation = 0;
    } else if (variant === 'outlined') {
      borderColor = colors.disabled;
      textColor = colors.onDisabled;
    } else {
      textColor = colors.onDisabled;
    }
  }

  // 3. Handle pressed state (visual feedback)
  let opacity = 1;
  if (isPressed && !isDisabled) {
    if (variant === 'filled' || variant === 'tonal' || variant === 'elevated') {
      opacity = 0.85; // Simple opacity feedback
    } else {
      backgroundColor = `${textColor}1A`; // 10% opacity of text color for background
    }
  }

  // 4. Determine sizing and typography
  let paddingVertical = spacing.sm;
  let paddingHorizontal = spacing.lg;
  let textVariant = typography.labelLarge;

  if (size === 'small') {
    paddingVertical = spacing.xs;
    paddingHorizontal = spacing.md;
    textVariant = typography.labelMedium;
  } else if (size === 'large') {
    paddingVertical = spacing.md;
    paddingHorizontal = spacing.xl;
    textVariant = typography.labelLarge; // Could be larger if needed
  }

  return StyleSheet.create({
    container: {
      backgroundColor,
      borderColor,
      borderWidth: variant === 'outlined' ? 1 : 0,
      borderRadius: shapes.pill, // Fully rounded for expressive
      paddingVertical,
      paddingHorizontal,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      opacity,
      elevation,
      shadowColor: colors.outline,
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: elevation > 0 ? 0.15 : 0,
      shadowRadius: elevation,
      gap: spacing.sm, // Gap between icon and text
    },
    text: {
      color: textColor,
      fontSize: textVariant.fontSize,
      fontWeight: textVariant.fontWeight as any,
      lineHeight: textVariant.lineHeight,
      letterSpacing: textVariant.letterSpacing,
      textAlign: 'center',
    },
    disabled: {
      opacity: 0.8, // Overall container opacity adjustment if needed, but handled above
    },
  });
};
