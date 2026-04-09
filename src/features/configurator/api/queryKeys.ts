export const configuratorQueryKeys = {
  schema: (productId: string) => ['configurator', 'schema', productId] as const,
  pricePreview: (productId: string, selectionHash: string) =>
    ['configurator', 'price', productId, selectionHash] as const,
} as const;

