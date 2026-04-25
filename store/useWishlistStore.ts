import { create } from 'zustand';
import type { WishlistItem } from '@/types';

interface WishlistState {
  items: WishlistItem[];
  setItems: (items: WishlistItem[]) => void;
  addLocal: (item: WishlistItem) => void;
  removeLocal: (id: string) => void;
}

export const useWishlistStore = create<WishlistState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  addLocal: (item) =>
    set((s) => ({ items: [item, ...s.items.filter((i) => i.id !== item.id)] })),
  removeLocal: (id) =>
    set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
}));
