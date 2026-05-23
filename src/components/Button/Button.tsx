import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { getButtonStyles } from './styles';
import type { ButtonProps } from './types';

export const Button = React.forwardRef<any, ButtonProps>(
  (
    {
      children,
      variant = 'filled',
      size = 'medium',
      color,
      fullWidth = false,
      iconLeft,
      iconRight,
      style,
      textStyle,
      disabled = false,
      ...rest
    },
    ref
  ) => {
    const theme = useTheme();

    return (
      <Pressable
        ref={ref}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        style={({ pressed }) => {
          const styles = getButtonStyles(
            theme,
            variant,
            size,
            pressed,
            disabled,
            color
          );
          return [
            styles.container,
            fullWidth && { width: '100%' },
            style,
          ];
        }}
        {...rest}
      >
        {({ pressed }) => {
          const styles = getButtonStyles(
            theme,
            variant,
            size,
            pressed,
            disabled,
            color
          );

          return (
            <>
              {iconLeft}
              {typeof children === 'string' ? (
                <Text style={[styles.text, textStyle]} numberOfLines={1}>
                  {children}
                </Text>
              ) : (
                children
              )}
              {iconRight}
            </>
          );
        }}
      </Pressable>
    );
  }
);

Button.displayName = 'Button';
