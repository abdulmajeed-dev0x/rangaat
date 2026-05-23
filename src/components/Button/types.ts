import type { PressableProps, StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type ButtonVariant = 'filled' | 'outlined' | 'text' | 'elevated' | 'tonal';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  /** The text to display inside the button */
  children: ReactNode;
  /** The visual variant of the button */
  variant?: ButtonVariant;
  /** The size of the button */
  size?: ButtonSize;
  /** Custom color override for the button (background for filled, text/border for outlined) */
  color?: string;
  /** Whether the button should take the full width of its container */
  fullWidth?: boolean;
  /** Icon to display before the text */
  iconLeft?: ReactNode;
  /** Icon to display after the text */
  iconRight?: ReactNode;
  /** Custom styles for the button container */
  style?: StyleProp<ViewStyle>;
  /** Custom styles for the button text */
  textStyle?: StyleProp<TextStyle>;
}
