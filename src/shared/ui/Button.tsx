import React from 'react';
import { Pressable, StyleSheet, type PressableProps, type TextStyle, type ViewStyle } from 'react-native';
import { tokens } from './tokens';
import { Text } from './Text';

type Props = PressableProps & {
  title: string;
  variant?: 'primary' | 'secondary' | 'cta';
};

export function Button({ title, variant = 'primary', style, disabled, ...rest }: Props) {
  const isCta = variant === 'cta';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        isCta ? styles.cta : variant === 'primary' ? styles.primary : styles.secondary,
        pressed && !disabled && styles.pressed,
        disabled && !isCta && styles.disabled,
        style as ViewStyle,
      ]}
      {...rest}
    >
      <Text
        variant="body"
        weight="700"
        style={[styles.label, variant === 'secondary' && styles.labelSecondary, isCta && styles.labelCta]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingVertical: tokens.space[3],
    paddingHorizontal: tokens.space[4],
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: tokens.colors.accent,
  },
  cta: {
    backgroundColor: tokens.colors.accent,
    minHeight: 58,
    borderRadius: 16,
  },
  secondary: {
    backgroundColor: tokens.colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: tokens.colors.muted,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.45,
  },
  label: {
    color: tokens.colors.onPrimary,
    fontSize: 16,
    fontWeight: '600',
  } satisfies TextStyle,
  labelSecondary: {
    color: tokens.colors.text,
  } satisfies TextStyle,
  labelCta: {
    fontSize: 17,
    letterSpacing: 0.2,
  } satisfies TextStyle,
});
