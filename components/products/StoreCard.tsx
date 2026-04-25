'use client';

import { Star } from 'lucide-react';
import Image from 'next/image';
import type { Product } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useCurrency } from '@/lib/CurrencyContext';

export function StoreCard({ product }: { product: Product }) {
  const { format } = useCurrency();
  return (
    <GlassCard className="p-4" hover={false}>
      <div className="flex gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/90">
          <Image
            src={product.storeLogo || product.image}
            alt={product.store}
            width={48}
            height={48}
            className="object-contain"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-semibold text-white">{product.store}</h4>
            {product.isBestValue && <Badge variant="success">Best value</Badge>}
            {!product.inStock && <Badge variant="accent">Out of stock</Badge>}
          </div>
          <p className="mt-1 text-2xl font-bold text-[#6C63FF]">
            {format(product.price)}
          </p>
          <div className="mt-1 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-0.5 text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-300" />
             {product.sellerRating?.toFixed(1) ?? '4.0'} seller
            </span>
            <span>·</span>
            <span>{product.deliveryTime}</span>
            <span>·</span>
            <span>
              {product.shippingCost === 0
                ? 'Free shipping'
                : `Ship ${format(product.shippingCost)}`}
            </span>
          </div>
          <a
            href={product.storeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-medium text-[#00D9FF] hover:underline"
          >
            Open store listing →
          </a>
        </div>
      </div>
    </GlassCard>
  );
}
