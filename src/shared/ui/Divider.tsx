import React, { memo } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { tokens } from './tokens';

export type DividerProps = {
  inset?: boolean;
  style?: StyleProp<ViewStyle>;
};

function DividerInner({ inset, style }: DividerProps) {
  return (
    <View
      style={[
        {
          height: 1,
          backgroundColor: tokens.colors.border,
          ...(inset ? { marginLeft: tokens.space[4] } : null),
        },
        style,
      ]}
    />
  );
}

export const Divider = memo(DividerInner);

