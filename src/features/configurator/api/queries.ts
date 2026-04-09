import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { configuratorRepository } from '@infrastructure/di/container';
import { configuratorQueryKeys } from './queryKeys';
import { useConfiguratorActions, useConfiguratorSelection } from '../model/store';

function stableHashSelection(selection: Record<string, string[]>) {
  const keys = Object.keys(selection).sort();
  const parts: string[] = [];
  for (const k of keys) {
    const v = [...(selection[k] ?? [])].sort();
    parts.push(`${k}=${v.join(',')}`);
  }
  return parts.join('|');
}

export function useConfiguratorSchemaQuery(productId: string) {
  const { setSchema } = useConfiguratorActions();
  const query = useQuery({
    queryKey: configuratorQueryKeys.schema(productId),
    queryFn: () => configuratorRepository.getSchema(productId),
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
    retry: 1,
    throwOnError: false,
  });
  useEffect(() => {
    if (query.data) setSchema(query.data);
  }, [query.data, setSchema]);
  return query;
}

export function useConfiguratorPricePreviewQuery(productId: string) {
  const selection = useConfiguratorSelection();
  const selectionHash = stableHashSelection(selection);

  return useQuery({
    queryKey: configuratorQueryKeys.pricePreview(productId, selectionHash),
    queryFn: () => configuratorRepository.previewPrice(productId, { selection }),
    staleTime: 0,
    gcTime: 5 * 60_000,
    retry: 0,
    throwOnError: false,
  });
}

