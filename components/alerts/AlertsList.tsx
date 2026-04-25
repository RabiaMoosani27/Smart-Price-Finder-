'use client';

import axios from 'axios';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';
import { GlassCard } from '@/components/ui/GlassCard';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { useCurrency } from '@/lib/CurrencyContext';

export function AlertsList() {
  const { format } = useCurrency();
  const user = useAuthStore((s) => s.user);
  const alerts = useAlertStore((s) => s.alerts);
  const setAlerts = useAlertStore((s) => s.setAlerts);
  const removeLocal = useAlertStore((s) => s.removeLocal);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!user) {
        setAlerts([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const { data } = await axios.get<{ alerts: typeof alerts }>(
          `/api/alerts?userId=${encodeURIComponent(user.uid)}`
        );
        if (!cancelled) setAlerts(data.alerts);
      } catch {
        if (!cancelled) toast.error('Could not load alerts');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [user, setAlerts]);

  async function remove(id: string) {
    try {
      await axios.delete(`/api/alerts?id=${encodeURIComponent(id)}`);
      removeLocal(id);
      toast.success('Alert removed');
    } catch {
      toast.error('Delete failed');
    }
  }

  if (!user) {
    return (
      <GlassCard className="p-8 text-center text-[var(--text-secondary)]" hover={false}>
        Login to view and manage your price alerts.
      </GlassCard>
    );
  }

  if (loading) {
    return (
      <GlassCard className="p-6" hover={false}>
        <SkeletonLoader className="h-6 w-1/3" />
        <SkeletonLoader className="mt-4 h-20 w-full" pulses={3} />
      </GlassCard>
    );
  }

  if (!alerts.length) {
    return (
      <GlassCard className="p-8 text-center text-[var(--text-secondary)]" hover={false}>
        No alerts yet. Tap the bell on a product card to create one.
      </GlassCard>
    );
  }

  return (
    <ul className="space-y-4">
      {alerts.map((a) => (
        <li key={a.id}>
          <GlassCard className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center" hover={false}>
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
              <Image src={a.productImage} alt="" fill className="object-contain p-1" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 font-medium text-white">{a.productName}</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Target:{' '}
                <span className="text-[#00F5A0]">{format(a.targetPrice)}</span>{' '}
                · Current at save: {format(a.currentPrice)}
              </p>
              <p className="mt-1 text-xs text-white/40">{a.email}</p>
            </div>
            <button
              type="button"
              onClick={() => remove(a.id)}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#FF6B6B] hover:bg-white/10"
            >
              Delete
            </button>
          </GlassCard>
        </li>
      ))}
    </ul>
  );
}
