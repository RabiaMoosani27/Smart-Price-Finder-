'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Product } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { GlassCard } from '@/components/ui/GlassCard';
import { useCurrency } from '@/lib/CurrencyContext';

function nextMidnightTs(): number {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + 1);
  d.setUTCHours(0, 0, 0, 0);
  return d.getTime();
}

function useCountdownReset() {
  const [end, setEnd] = useState(nextMidnightTs);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (now >= end) {
      setEnd(nextMidnightTs());
    }
  }, [now, end]);

  const ms = Math.max(0, end - now);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function DealOfTheDay({ deals }: { deals: Product[] }) {
  const { format } = useCurrency();
  const timer = useCountdownReset();
  return (
    <section className="py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            🔥 Deal of the Day
          </h2>
          <div className="rounded-xl border border-[#FF6B6B]/40 bg-[#FF6B6B]/10 px-4 py-2 font-mono text-lg text-[#FF9B9B]">
            Ends in {timer}
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
          {deals.map((p) => (
            <Link key={p.id} href={`/product/${encodeURIComponent(p.id)}`} className="min-w-[240px] shrink-0">
              <GlassCard className="h-full p-4" hover>
                <Badge variant="hot" className="mb-2">
                  HOT DEAL
                </Badge>
                <div className="relative mb-3 flex h-36 items-center justify-center rounded-xl bg-white">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={160}
                    height={160}
                    className="max-h-32 object-contain"
                  />
                </div>
                <p className="mb-2 line-clamp-2 min-h-[2.5rem] text-sm text-white">
                  {p.name}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#6C63FF]">
                    {format(p.price)}
                  </span>
                  {p.discount > 0 && (
                    <span className="text-sm text-[var(--text-secondary)] line-through">
                      {format(p.originalPrice)}
                    </span>
                  )}
                </div>
                {p.discount > 0 && (
                  <p className="mt-1 text-sm font-medium text-[#00F5A0]">
                    {p.discount}% off
                  </p>
                )}
                <p className="mt-2 text-xs uppercase tracking-wide text-[var(--text-secondary)]">
                  {p.store}
                </p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
