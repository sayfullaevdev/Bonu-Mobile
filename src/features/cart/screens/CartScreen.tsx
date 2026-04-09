import React, { useCallback } from 'react';
import { FlatList } from 'react-native';
import { useCartStore } from '@entities/cart/state/cartStore';
import { Box, Button, Divider, EmptyState, Stack, Text, tokens } from '@shared/ui';
import { ru } from '@shared/i18n/ru';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CartStackParamList } from '@app/navigation/types';
import { Screen } from '@widgets/layout/Screen';
import type { CartLine } from '@entities/cart';
import { CartLineRow } from '../ui/CartLineRow';

type Props = NativeStackScreenProps<CartStackParamList, 'CartMain'>;

export function CartScreen({ navigation }: Props) {
  const lines = useCartStore((s) => s.lines);
  const removeLine = useCartStore((s) => s.removeLine);
  const clear = useCartStore((s) => s.clear);

  const totalCents = lines.reduce((acc, l) => acc + l.unitPriceCents * l.quantity, 0);
  const currency = lines[0]?.currency ?? 'UZS';

  const onRemove = useCallback((id: string) => removeLine(id), [removeLine]);

  return (
    <Screen>
      <Text variant="heading">{ru.cart.title}</Text>
      {lines.length === 0 ? (
        <EmptyState
          title={ru.cart.emptyTitle}
          description={ru.cart.emptyHint}
          actionTitle={ru.cart.toCatalog}
          onActionPress={() => navigation.navigate('Constructor', { screen: 'Catalog' })}
        />
      ) : (
        <>
          <Box mt={3}>
            <Divider />
          </Box>
          <FlatList<CartLine>
            data={lines}
            keyExtractor={keyExtractor}
            renderItem={({ item }) => <CartLineRow item={item} onRemove={onRemove} />}
            removeClippedSubviews
            initialNumToRender={10}
            windowSize={10}
            contentContainerStyle={listContentStyle}
            accessibilityLabel={ru.cart.a11yList}
          />
        </>
      )}
      {lines.length > 0 ? (
        <Box mt={4}>
          <Stack gap={3}>
            <Box bg="surface2" radius="md" p={4} row align="center" justify="space-between">
              <Text tone="muted">{ru.cart.subtotal}</Text>
              <Text variant="title">
                {(totalCents / 100).toFixed(2)} {currency}
              </Text>
            </Box>
            <Button title={ru.cart.clear} variant="secondary" onPress={() => clear()} />
          </Stack>
        </Box>
      ) : null}
      {lines.length > 0 ? (
        <Box mt={3}>
          <Button title={ru.cart.continue} onPress={() => navigation.navigate('Constructor', { screen: 'Catalog' })} />
        </Box>
      ) : null}
    </Screen>
  );
}

const keyExtractor = (item: CartLine) => item.id;

const listContentStyle = { paddingTop: tokens.space[2], paddingBottom: tokens.space[2] };
