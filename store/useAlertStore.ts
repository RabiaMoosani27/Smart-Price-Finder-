import { create } from 'zustand';
import type { Alert } from '@/types';

interface AlertState {
  alerts: Alert[];
  setAlerts: (a: Alert[]) => void;
  addLocal: (a: Alert) => void;
  removeLocal: (id: string) => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: [],
  setAlerts: (alerts) => set({ alerts }),
  addLocal: (a) =>
    set((s) => ({ alerts: [a, ...s.alerts.filter((x) => x.id !== a.id)] })),
  removeLocal: (id) =>
    set((s) => ({ alerts: s.alerts.filter((x) => x.id !== id) })),
}));
