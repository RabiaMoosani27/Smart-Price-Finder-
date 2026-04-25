import type { Alert, WishlistItem } from '@/types';

const alerts = new Map<string, Alert>();
const wishlist = new Map<string, WishlistItem>();

function randomId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

export function memoryAddAlert(
  input: Omit<Alert, 'id' | 'createdAt'>
): Alert {
  const id = randomId('al');
  const a: Alert = {
    ...input,
    id,
    createdAt: new Date().toISOString(),
  };
  alerts.set(id, a);
  return a;
}

export function memoryListAlerts(userId: string): Alert[] {
  return Array.from(alerts.values()).filter((a) => a.userId === userId);
}

export function memoryDeleteAlert(id: string): boolean {
  return alerts.delete(id);
}

export function memoryAddWishlist(
  input: Omit<WishlistItem, 'id' | 'addedAt'>
): WishlistItem {
  const id = randomId('wl');
  const w: WishlistItem = {
    ...input,
    id,
    addedAt: new Date().toISOString(),
  };
  wishlist.set(id, w);
  return w;
}

export function memoryListWishlist(userId: string): WishlistItem[] {
  return Array.from(wishlist.values()).filter((w) => w.userId === userId);
}

export function memoryDeleteWishlist(id: string): boolean {
  return wishlist.delete(id);
}
