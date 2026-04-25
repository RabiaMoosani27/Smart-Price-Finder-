import { create } from 'zustand';
import type { Product } from '@/types';

export type SearchSort =
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'delivery'
  | 'value';

interface SearchState {
  query: string;
  results: Product[];
  loading: boolean;
  sort: SearchSort;
  country: string;
  setQuery: (q: string) => void;
  setResults: (r: Product[]) => void;
  setLoading: (v: boolean) => void;
  setSort: (s: SearchSort) => void;
  setCountry: (c: string) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  results: [],
  loading: false,
  sort: 'value',
  country: 'PK',
  setQuery: (query) => set({ query }),
  setResults: (results) => set({ results }),
  setLoading: (loading) => set({ loading }),
  setSort: (sort) => set({ sort }),
  setCountry: (country) => set({ country }),
}));
