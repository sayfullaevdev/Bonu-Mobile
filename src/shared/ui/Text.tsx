import React, { memo } from 'react';
import { Text as RNText, type StyleProp, type TextProps as RNTextProps, type TextStyle } from 'react-native';
import { tokens } from './tokens';

export type TextVariant = 'heading' | 'title' | 'body' | 'caption';
export type TextTone = 'default' | 'muted' | 'danger';

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  tone?: TextTone;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  style?: StyleProp<TextStyle>;
};

function toneColor(tone: TextTone) {
  switch (tone) {
    case 'muted':
      return tokens.colors.muted;
    case 'danger':
      return tokens.colors.danger;
    default:
      return tokens.colors.text;
  }
}

function TextInner({
  variant = 'body',
  tone = 'default',
  align,
  weight,
  style,
  children,
  ...rest
}: TextProps) {
  const base = tokens.typography[variant];
  return (
    <RNText
      {...rest}
      style={[
        { color: toneColor(tone), ...base, ...(align ? { textAlign: align } : null), ...(weight ? { fontWeight: weight } : null) },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

export const Text = memo(TextInner);

