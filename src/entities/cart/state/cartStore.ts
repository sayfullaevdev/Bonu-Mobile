import { create } from 'zustand';
import type { CartLine } from '../model/Cart';

type State = {
  lines: CartLine[];
  addLine: (input: Omit<CartLine, 'id'> & { id?: string }) => void;
  removeLine: (id: string) => void;
  clear: () => void;
};

function genId() {
  return `line_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

export const useCartStore = create<State>((set, get) => ({
  lines: [],
  addLine: (input) => {
    const id = input.id ?? genId();
    set({ lines: [...get().lines, { ...input, id }] });
  },
  removeLine: (id) => set({ lines: get().lines.filter((l) => l.id !== id) }),
  clear: () => set({ lines: [] }),
}));

