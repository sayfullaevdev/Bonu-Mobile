import React from 'react';
import { View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import { tokens, type Space } from './tokens';

type SpacingProps = {
  m?: Space;
  mx?: Space;
  my?: Space;
  mt?: Space;
  mr?: Space;
  mb?: Space;
  ml?: Space;
  p?: Space;
  px?: Space;
  py?: Space;
  pt?: Space;
  pr?: Space;
  pb?: Space;
  pl?: Space;
};

type LayoutProps = {
  flex?: ViewStyle['flex'];
  row?: boolean;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  wrap?: ViewStyle['flexWrap'];
  grow?: boolean;
  shrink?: boolean;
  w?: ViewStyle['width'];
  h?: ViewStyle['height'];
  minH?: ViewStyle['minHeight'];
  bg?: keyof typeof tokens.colors;
  radius?: keyof typeof tokens.radius;
  border?: boolean;
};

export type BoxProps = SpacingProps &
  LayoutProps & {
    style?: StyleProp<ViewStyle>;
    children?: React.ReactNode;
    testID?: string;
  } & Omit<ViewProps, 'style'>;

function s(v?: Space) {
  return v === undefined ? undefined : tokens.space[v];
}

export function Box({
  children,
  style,
  testID,
  m,
  mx,
  my,
  mt,
  mr,
  mb,
  ml,
  p,
  px,
  py,
  pt,
  pr,
  pb,
  pl,
  flex,
  row,
  align,
  justify,
  wrap,
  grow,
  shrink,
  w,
  h,
  minH,
  bg,
  radius,
  border,
  ...rest
}: BoxProps) {
  const computed: ViewStyle = {
    ...(flex !== undefined ? { flex } : null),
    ...(grow ? { flexGrow: 1 } : null),
    ...(shrink ? { flexShrink: 1 } : null),
    ...(row ? { flexDirection: 'row' } : null),
    ...(align ? { alignItems: align } : null),
    ...(justify ? { justifyContent: justify } : null),
    ...(wrap ? { flexWrap: wrap } : null),
    ...(w !== undefined ? { width: w } : null),
    ...(h !== undefined ? { height: h } : null),
    ...(minH !== undefined ? { minHeight: minH } : null),
    ...(bg ? { backgroundColor: tokens.colors[bg] } : null),
    ...(radius ? { borderRadius: tokens.radius[radius] } : null),
    ...(border ? { borderWidth: 1, borderColor: tokens.colors.border } : null),
    ...(m !== undefined ? { margin: s(m) } : null),
    ...(mx !== undefined ? { marginHorizontal: s(mx) } : null),
    ...(my !== undefined ? { marginVertical: s(my) } : null),
    ...(mt !== undefined ? { marginTop: s(mt) } : null),
    ...(mr !== undefined ? { marginRight: s(mr) } : null),
    ...(mb !== undefined ? { marginBottom: s(mb) } : null),
    ...(ml !== undefined ? { marginLeft: s(ml) } : null),
    ...(p !== undefined ? { padding: s(p) } : null),
    ...(px !== undefined ? { paddingHorizontal: s(px) } : null),
    ...(py !== undefined ? { paddingVertical: s(py) } : null),
    ...(pt !== undefined ? { paddingTop: s(pt) } : null),
    ...(pr !== undefined ? { paddingRight: s(pr) } : null),
    ...(pb !== undefined ? { paddingBottom: s(pb) } : null),
    ...(pl !== undefined ? { paddingLeft: s(pl) } : null),
  };

  return (
    <View {...rest} testID={testID} style={[computed, style]}>
      {children}
    </View>
  );
}

