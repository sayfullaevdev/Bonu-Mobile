import React, { memo } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import type { Money } from '../../model/types';
import { Box, Loader, Text } from '@shared/ui';
import { ru } from '@shared/i18n/ru';

type Props = {
  query: UseQueryResult<Money, Error>;
  optimisticCents?: number | null;
};

function PriceSummaryInner({ query, optimisticCents }: Props) {
  const { data, isPending, isError, error } = query;

  if (isPending) {
    return (
      <Box row align="center">
        <Loader size="small" />
        <Box ml={2}>
          <Text tone="muted" variant="caption">
            {ru.price.calculating}
          </Text>
        </Box>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box bg="surface2" radius="md" p={4}>
        <Text tone="danger" variant="caption">
          {ru.price.unavailable}
        </Text>
        <Box mt={1}>
          <Text tone="muted" variant="caption">
            {error.message}
          </Text>
        </Box>
      </Box>
    );
  }

  if (!data) {
    if (optimisticCents === null || optimisticCents === undefined) return null;
    return (
      <Box bg="surface2" radius="md" p={4} row align="center" justify="space-between">
        <Text tone="muted">{ru.price.total}</Text>
        <Text variant="title">{(optimisticCents / 100).toFixed(2)}</Text>
      </Box>
    );
  }

  return (
    <Box bg="surface2" radius="md" p={4} row align="center" justify="space-between">
      <Text tone="muted">{ru.price.total}</Text>
      <Text variant="title">
        {(data.cents / 100).toFixed(2)} {data.currency}
      </Text>
    </Box>
  );
}

export const PriceSummary = memo(PriceSummaryInner);

