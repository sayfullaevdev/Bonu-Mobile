import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import type { ConfigSchema, Selection } from './types';
import { completionByGroup, pruneSelectionToSchema } from './selectors';
import { computeLocalPrice } from './pricing';

type ConfiguratorState = {
  productId: string | null;
  schema: ConfigSchema | null;
  selection: Selection;

  // derived
  completion: Record<string, boolean>;
  isComplete: boolean;
  localTotalCents: number | null;

  // actions
  setProductId: (id: string) => void;
  setSchema: (schema: ConfigSchema) => void;
  reset: () => void;
  toggleChoice: (groupId: string, choiceId: string) => void;
  setSingleChoice: (groupId: string, choiceId: string) => void;
  clearGroup: (groupId: string) => void;
};

function recompute(schema: ConfigSchema | null, selection: Selection) {
  if (!schema) {
    return { completion: {}, isComplete: false, localTotalCents: null, selection };
  }
  const pruned = pruneSelectionToSchema(schema, selection);
  const completion = completionByGroup(schema, pruned);
  const isComplete = schema.groups.every((g) => completion[g.id] === true);
  const localTotalCents = computeLocalPrice(schema, pruned);
  return { completion, isComplete, localTotalCents, selection: pruned };
}

function applyResets(schema: ConfigSchema, groupId: string, nextSelection: Selection): Selection {
  const group = schema.groups.find((g) => g.id === groupId);
  if (!group?.resetsOnChange?.length) return nextSelection;
  const out: Selection = { ...nextSelection };
  for (const resetId of group.resetsOnChange) {
    out[resetId] = [];
  }
  return out;
}

export const useConfiguratorStore = create<ConfiguratorState>((set, get) => ({
  productId: null,
  schema: null,
  selection: {},
  completion: {},
  isComplete: false,
  localTotalCents: null,

  setProductId: (productId) => set({ productId }),

  setSchema: (schema) => {
    const { selection } = get();
    const next = recompute(schema, selection);
    set({ schema, ...next });
  },

  reset: () =>
    set({
      productId: null,
      schema: null,
      selection: {},
      completion: {},
      isComplete: false,
      localTotalCents: null,
    }),

  toggleChoice: (groupId, choiceId) => {
    const { schema, selection } = get();
    if (!schema) return;
    const group = schema.groups.find((g) => g.id === groupId);
    if (!group) return;
    const current = new Set(selection[groupId] ?? []);
    if (current.has(choiceId)) current.delete(choiceId);
    else current.add(choiceId);
    let nextGroup = Array.from(current);
    if (nextGroup.length > group.max) nextGroup = nextGroup.slice(-group.max);
    let nextSelection: Selection = { ...selection, [groupId]: nextGroup };
    nextSelection = applyResets(schema, groupId, nextSelection);
    const derived = recompute(schema, nextSelection);
    set(derived);
  },

  setSingleChoice: (groupId, choiceId) => {
    const { schema, selection } = get();
    if (!schema) return;
    let nextSelection: Selection = { ...selection, [groupId]: [choiceId] };
    nextSelection = applyResets(schema, groupId, nextSelection);
    const derived = recompute(schema, nextSelection);
    set(derived);
  },

  clearGroup: (groupId) => {
    const { schema, selection } = get();
    if (!schema) return;
    const nextSelection: Selection = { ...selection, [groupId]: [] };
    const derived = recompute(schema, nextSelection);
    set(derived);
  },
}));

// selector hooks (performance-safe)
export const useConfiguratorSelection = () => useConfiguratorStore(useShallow((s) => s.selection));
export const useConfiguratorSchema = () => useConfiguratorStore((s) => s.schema);
export const useConfiguratorCompletion = () => useConfiguratorStore(useShallow((s) => s.completion));
export const useConfiguratorIsComplete = () => useConfiguratorStore((s) => s.isComplete);
export const useConfiguratorLocalTotalCents = () => useConfiguratorStore((s) => s.localTotalCents);
export const useConfiguratorActions = () =>
  useConfiguratorStore(
    useShallow((s) => ({
      setProductId: s.setProductId,
      setSchema: s.setSchema,
      reset: s.reset,
      toggleChoice: s.toggleChoice,
      setSingleChoice: s.setSingleChoice,
      clearGroup: s.clearGroup,
    })),
  );

