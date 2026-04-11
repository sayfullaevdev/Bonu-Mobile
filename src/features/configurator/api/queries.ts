import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { configuratorRepository } from '@infrastructure/di/container';
import { configuratorQueryKeys } from './queryKeys';
import { useConfiguratorActions, useConfiguratorSelection } from '../model/store';
import type { Selection } from '../model/types';

const PRICE_PREVIEW_DEBOUNCE_MS = 320;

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

/**
 * Price preview is debounced so rapid taps (shape / flavor / color) do not
 * trigger a network request and full-screen re-render on every frame.
 */
export function useConfiguratorPricePreviewQuery(productId: string) {
  const selection = useConfiguratorSelection();
  const selectionHash = useMemo(() => stableHashSelection(selection), [selection]);

  const selectionRef = useRef(selection);
  selectionRef.current = selection;

  const snapshotForPriceRef = useRef<Selection>(selection);
  const [debouncedHash, setDebouncedHash] = useState(() => stableHashSelection(selection));

  useEffect(() => {
    const snap = selectionRef.current;
    snapshotForPriceRef.current = snap;
    setDebouncedHash(stableHashSelection(snap));
  }, [productId]);

  useEffect(() => {
    const id = setTimeout(() => {
      const snap = selectionRef.current;
      snapshotForPriceRef.current = snap;
      setDebouncedHash(stableHashSelection(snap));
    }, PRICE_PREVIEW_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [selectionHash]);

  return useQuery({
    queryKey: configuratorQueryKeys.pricePreview(productId, debouncedHash),
    queryFn: () => configuratorRepository.previewPrice(productId, { selection: snapshotForPriceRef.current }),
    staleTime: 4_000,
    gcTime: 5 * 60_000,
    retry: 0,
    throwOnError: false,
    placeholderData: (prev) => prev,
  });
}
