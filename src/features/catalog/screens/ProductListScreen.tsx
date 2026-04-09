import React, { useCallback } from 'react';
import { FlatList } from 'react-native';
import { useProducts } from '../hooks/useProducts';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CatalogFlowParamList } from '@app/navigation/types';
import type { ProductSummary } from '@entities/product';
import { Screen } from '@widgets/layout/Screen';
import { EmptyState, Loader, Text, tokens } from '@shared/ui';
import { ru } from '@shared/i18n/ru';
import { ProductCard } from '../ui/ProductCard';

type Props = NativeStackScreenProps<CatalogFlowParamList, 'Catalog'>;

export function ProductListScreen({ navigation }: Props) {
  const onPress = useCallback(
    (id: string) => navigation.navigate('Configurator', { productId: id }),
    [navigation],
  );

  const { data, isPending, isError, error } = useProducts();

  if (isPending) {
    return (
      <Screen>
        <Loader fullscreen />
      </Screen>
    );
  }

  if (isError) {
    return (
      <Screen>
        <EmptyState
          title={ru.catalog.loadError}
          description={error.message}
          actionTitle={ru.catalog.retry}
          onActionPress={() => navigation.replace('Catalog')}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text variant="heading">{ru.catalog.title}</Text>
      <FlatList<ProductSummary>
        data={data ?? []}
        keyExtractor={keyExtractor}
        renderItem={({ item }) => <ProductCard item={item} onPress={onPress} />}
        initialNumToRender={8}
        windowSize={8}
        maxToRenderPerBatch={8}
        updateCellsBatchingPeriod={50}
        removeClippedSubviews
        getItemLayout={getItemLayout}
        contentContainerStyle={contentContainerStyle}
        accessibilityLabel={ru.catalog.a11yList}
      />
    </Screen>
  );
}

const ITEM_H = 84 + tokens.space[3];

const keyExtractor = (item: ProductSummary) => item.id;

const getItemLayout = (_: ArrayLike<ProductSummary> | null | undefined, index: number) => ({
  length: ITEM_H,
  offset: ITEM_H * index,
  index,
});

const contentContainerStyle = { paddingTop: tokens.space[4], paddingBottom: tokens.space[4] };
