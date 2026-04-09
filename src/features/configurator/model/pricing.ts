import type { ConfigSchema, Selection } from './types';

export function computeLocalPrice(schema: ConfigSchema, selection: Selection): number {
  let total = schema.basePriceCents;
  for (const g of schema.groups) {
    const ids = selection[g.id] ?? [];
    for (const id of ids) {
      const c = g.choices.find((x) => x.id === id);
      if (c) total += c.priceModifierCents;
    }
  }
  return total;
}
