'use client';

import type { GlobalPrice } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { useCurrency } from '@/lib/CurrencyContext';

export function GlobalPricePanel({
  gp,
  cheapest,
}: {
  gp: GlobalPrice;
  cheapest: boolean;
}) {
  const { format } = useCurrency();
  return (
    <GlassCard
      className={`p-4 ${cheapest ? 'ring-2 ring-[#00F5A0]/50' : ''}`}
      hover={false}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-2xl">
            {gp.flag}{' '}
            <span className="text-lg font-semibold text-white">{gp.country}</span>
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{gp.store}</p>
        </div>
        {cheapest && <Badge variant="success">CHEAPEST</Badge>}
      </div>
      <p className="mt-4 text-xl font-bold text-[#6C63FF]">
        {gp.price.toLocaleString('en-PK')} {gp.currency}
      </p>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        ≈ {format(gp.priceInPKR)}
      </p>
    </GlassCard>
  );
}
