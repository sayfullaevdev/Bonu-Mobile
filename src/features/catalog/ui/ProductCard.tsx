import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { ProductSummary } from '@entities/product';
import { Box, Text, tokens } from '@shared/ui';
import { ru } from '@shared/i18n/ru';

type Props = {
  item: ProductSummary;
  onPress: (id: string) => void;
};

function ProductCardInner({ item, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={ru.product.a11yOpen(item.title)}
      onPress={() => onPress(item.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Box>
        <Text variant="title">{item.title}</Text>
        <Box mt={2}>
          <Text tone="muted">
            {ru.product.fromPrice} {(item.basePriceCents / 100).toFixed(2)} {item.currency}
          </Text>
        </Box>
      </Box>
    </Pressable>
  );
}

export const ProductCard = memo(ProductCardInner);

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.surface,
    borderRadius: tokens.radius.md,
    padding: tokens.space[4],
    marginBottom: tokens.space[3],
    minHeight: 84,
    justifyContent: 'center',
  },
  pressed: { opacity: 0.9 },
});

