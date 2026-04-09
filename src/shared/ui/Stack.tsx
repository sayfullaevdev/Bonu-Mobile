import React, { memo } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { tokens, type Space } from './tokens';

export type StackDirection = 'vertical' | 'horizontal';

export type StackProps = {
  direction?: StackDirection;
  gap?: Space;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  wrap?: ViewStyle['flexWrap'];
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

function StackInner({
  direction = 'vertical',
  gap = 0,
  align,
  justify,
  wrap,
  style,
  children,
}: StackProps) {
  const isRow = direction === 'horizontal';
  const space = tokens.space[gap];
  const items = React.Children.toArray(children);

  return (
    <View
      style={[
        {
          flexDirection: isRow ? 'row' : 'column',
          ...(align ? { alignItems: align } : null),
          ...(justify ? { justifyContent: justify } : null),
          ...(wrap ? { flexWrap: wrap } : null),
        },
        style,
      ]}
    >
      {items.map((child, idx) => (
        <View
          key={idx}
          style={
            idx === 0
              ? undefined
              : isRow
                ? { marginLeft: space }
                : { marginTop: space }
          }
        >
          {child}
        </View>
      ))}
    </View>
  );
}

export const Stack = memo(StackInner);

