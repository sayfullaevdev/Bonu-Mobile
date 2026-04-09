import type { ConfigSchema, Selection } from './types';

export function getGroup(schema: ConfigSchema | null, groupId: string) {
  return schema?.groups.find((g) => g.id === groupId) ?? null;
}

export function isSelectionValidForSchema(schema: ConfigSchema, selection: Selection): boolean {
  for (const g of schema.groups) {
    const ids = selection[g.id] ?? [];
    if (ids.length < g.min) return false;
    if (ids.length > g.max) return false;
    for (const id of ids) {
      if (!g.choices.some((c) => c.id === id)) return false;
    }
  }
  return true;
}

export function pruneSelectionToSchema(schema: ConfigSchema, selection: Selection): Selection {
  const next: Selection = {};
  for (const g of schema.groups) {
    const set = new Set(selection[g.id] ?? []);
    const validIds = new Set(g.choices.map((c) => c.id));
    const filtered = Array.from(set).filter((id) => validIds.has(id));
    next[g.id] = filtered.slice(-g.max);
  }
  return next;
}

export function completionByGroup(schema: ConfigSchema, selection: Selection): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const g of schema.groups) {
    const n = (selection[g.id] ?? []).length;
    out[g.id] = n >= g.min && n <= g.max;
  }
  return out;
}

