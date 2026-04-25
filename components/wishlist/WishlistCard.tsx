'use client';

import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import type { WishlistItem } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCurrency } from '@/lib/CurrencyContext';

export function WishlistCard({ item }: { item: WishlistItem }) {
  const { format } = useCurrency();
  const removeLocal = useWishlistStore((s) => s.removeLocal);

  async function remove() {
    try {
      await axios.delete(`/api/wishlist?id=${encodeURIComponent(item.id)}`);
      removeLocal(item.id);
      toast.success('Removed');
    } catch {
      toast.error('Could not remove');
    }
  }

  const p = item.product;

  return (
    <GlassCard className="flex flex-col gap-4 p-4 sm:flex-row" hover={false}>
      <div className="relative mx-auto h-40 w-40 shrink-0 overflow-hidden rounded-xl bg-white sm:mx-0">
        <Image src={p.image} alt={p.name} fill className="object-contain p-2" />
      </div>
      <div className="min-w-0 flex-1">
        <Link
          href={`/product/${encodeURIComponent(p.id)}`}
          className="text-lg font-semibold text-white hover:text-[#00D9FF]"
        >
          {p.name}
        </Link>
        <p className="mt-2 text-2xl font-bold text-[#6C63FF]">{format(p.price)}</p>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {p.store} · {p.deliveryTime}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/product/${encodeURIComponent(p.id)}`}
            className="gradient-btn px-5 py-2 text-sm font-medium"
          >
            View deal
          </Link>
          <button
            type="button"
            onClick={remove}
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-2 text-sm text-[#FF6B6B] hover:bg-white/10"
          >
            Remove
          </button>
        </div>
      </div>
    </GlassCard>
  );
}
