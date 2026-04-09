import React, { memo, useCallback } from 'react';
import { StyleSheet } from 'react-native';
import type { CartLine } from '@entities/cart';
import { Box, Button, Stack, Text, tokens } from '@shared/ui';
import { ru } from '@shared/i18n/ru';

type Props = {
  item: CartLine;
  onRemove: (id: string) => void;
};

function CartLineRowInner({ item, onRemove }: Props) {
  const handleRemove = useCallback(() => onRemove(item.id), [item.id, onRemove]);

  return (
    <Box py={3} style={styles.row}>
      <Box grow>
        <Text variant="title">{item.title}</Text>
        <Box mt={1}>
          <Text tone="muted" variant="caption">
            ×{item.quantity} · {(item.unitPriceCents / 100).toFixed(2)} {item.currency}
          </Text>
        </Box>
      </Box>
      <Stack>
        <Button title={ru.cart.remove} variant="secondary" onPress={handleRemove} />
      </Stack>
    </Box>
  );
}

export const CartLineRow = memo(CartLineRowInner);

const styles = StyleSheet.create({
  row: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

