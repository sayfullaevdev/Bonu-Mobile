import React from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewProps, type ViewProps } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { tokens } from '@shared/ui/tokens';

type BaseProps = {
  children: React.ReactNode;
  testID?: string;
  bg?: string;
  paddingX?: number;
  /** По умолчанию все стороны. Для экранов с тёмной шапкой под статус-бар: `['bottom','left','right']`. */
  edges?: Edge[];
};

type FixedProps = BaseProps & ViewProps & { scroll?: false };
type ScrollProps = BaseProps & ScrollViewProps & { scroll: true };
type Props = FixedProps | ScrollProps;

/** Shared screen shell: safe area + horizontal padding. */
export function Screen(props: Props) {
  const { children } = props;
  const paddingX = 'paddingX' in props && props.paddingX !== undefined ? props.paddingX : tokens.space[4];
  const bg = 'bg' in props && props.bg ? props.bg : tokens.colors.bg;
  // При наличии нижнего таб-бара обычно НЕ нужно добавлять safe-area снизу (иначе появляется «лишний» отступ).
  const edges = 'edges' in props && props.edges ? props.edges : (['top', 'left', 'right'] as const);

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: bg }]}
      edges={edges}
      testID={'testID' in props ? props.testID : undefined}
    >
      {'scroll' in props && props.scroll ? (
        <ScrollView
          {...props}
          style={[styles.flex, props.style]}
          contentContainerStyle={[styles.scrollContent, { paddingHorizontal: paddingX }, props.contentContainerStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        <View {...props} style={[styles.inner, { paddingHorizontal: paddingX }, props.style]}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  inner: { flex: 1 },
  scrollContent: { paddingTop: tokens.space[4], paddingBottom: tokens.space[4] },
});
