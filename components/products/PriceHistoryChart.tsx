'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import type { PriceHistory } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { useCurrency } from '@/lib/CurrencyContext';

const ResponsiveContainer = dynamic(
  () => import('recharts').then((m) => m.ResponsiveContainer),
  { ssr: false }
);
const AreaChart = dynamic(
  () => import('recharts').then((m) => m.AreaChart),
  { ssr: false }
);
const Area = dynamic(() => import('recharts').then((m) => m.Area), {
  ssr: false,
});
const XAxis = dynamic(() => import('recharts').then((m) => m.XAxis), {
  ssr: false,
});
const YAxis = dynamic(() => import('recharts').then((m) => m.YAxis), {
  ssr: false,
});
const CartesianGrid = dynamic(
  () => import('recharts').then((m) => m.CartesianGrid),
  { ssr: false }
);
const Tooltip = dynamic(() => import('recharts').then((m) => m.Tooltip), {
  ssr: false,
});

export function PriceHistoryChart({ history }: { history: PriceHistory[] }) {
  const { format } = useCurrency();
  const stats = useMemo(() => {
    const prices = history.map((h) => h.price);
    const low = Math.min(...prices);
    const high = Math.max(...prices);
    const current = prices[prices.length - 1] ?? 0;
    const avg = prices.reduce((a, b) => a + b, 0) / prices.length;
    const avgLabel = format(Math.round(avg));
    const insight =
      current <= low * 1.02
        ? 'Price is near 90-day lows — strong time to buy if stock is good.'
        : current >= high * 0.98
          ? 'Price is near 90-day highs — consider waiting for a sale or coupon.'
          : `Price is mid-range vs 90-day average (${avgLabel}).`;
    return { low, high, current, insight };
  }, [history, format]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <GlassCard className="p-4" hover={false}>
          <p className="text-xs uppercase tracking-wide text-[var(--text-secondary)]">
            Lowest (90d)
          </p>
          <p className="mt-2 text-2xl font-bold text-[#00F5A0]">
            {format(stats.low)}
          </p>
        </GlassCard>
        <GlassCard className="p-4" hover={false}>
          <p className="text-xs uppercase tracking-wide text-[var(--text-secondary)]">
            Current
          </p>
          <p className="mt-2 text-2xl font-bold text-[#6C63FF]">
            {format(stats.current)}
          </p>
        </GlassCard>
        <GlassCard className="p-4" hover={false}>
          <p className="text-xs uppercase tracking-wide text-[var(--text-secondary)]">
            Highest (90d)
          </p>
          <p className="mt-2 text-2xl font-bold text-[#FF6B6B]">
            {format(stats.high)}
          </p>
        </GlassCard>
      </div>

      <div className="h-80 w-full rounded-2xl border border-white/10 bg-white/[0.02] p-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6C63FF" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#00D9FF" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#A0A0B0', fontSize: 10 }}
              tickFormatter={(v: string) => v.slice(5)}
            />
            <YAxis
              tick={{ fill: '#A0A0B0', fontSize: 10 }}
              tickFormatter={(v: number) => `Rs.${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                background: '#12121a',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
              }}
              labelStyle={{ color: '#fff' }}
              formatter={(value) => {
                const n = typeof value === 'number' ? value : Number(value);
                const label = Number.isFinite(n)
                  ? `Rs. ${n.toLocaleString('en-PK')}`
                  : String(value ?? '');
                return [label, 'Price'];
              }}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="#6C63FF"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#priceGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <GlassCard className="p-4" hover={false}>
        <p className="text-sm text-white">
          <span className="font-semibold text-[#00D9FF]">📊 AI Insight:</span>{' '}
          {stats.insight}
        </p>
      </GlassCard>
    </div>
  );
}
