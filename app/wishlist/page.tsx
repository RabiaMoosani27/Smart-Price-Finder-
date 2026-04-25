'use client';

import axios from 'axios';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { WishlistCard } from '@/components/wishlist/WishlistCard';
import { GlassCard } from '@/components/ui/GlassCard';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

export default function WishlistPage() {
  const user = useAuthStore((s) => s.user);
  const items = useWishlistStore((s) => s.items);
  const setItems = useWishlistStore((s) => s.setItems);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!user) {
        setItems([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const { data } = await axios.get<{ items: typeof items }>(
          `/api/wishlist?userId=${encodeURIComponent(user.uid)}`
        );
        if (!cancelled) setItems(data.items);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, setItems]);

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <GlassCard className="p-10 text-center" hover={false}>
          <h1 className="text-2xl font-bold text-white">Wishlist</h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Login to sync your saved deals across devices.
          </p>
        </GlassCard>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <SkeletonLoader className="h-10 w-1/3" />
        <SkeletonLoader className="mt-6 h-32 w-full" pulses={3} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10">
      <h1 className="text-3xl font-bold text-white">Your Wishlist</h1>
      {items.length === 0 ? (
        <GlassCard className="p-8 text-center text-[var(--text-secondary)]" hover={false}>
          Nothing saved yet — tap the heart on any product card.
        </GlassCard>
      ) : (
        items.map((item) => <WishlistCard key={item.id} item={item} />)
      )}
    </div>
  );
}
