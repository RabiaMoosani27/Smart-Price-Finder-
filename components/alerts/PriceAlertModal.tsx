'use client';

import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import toast from 'react-hot-toast';
import type { Product } from '@/types';
import { useCurrency } from '@/lib/CurrencyContext';
import { useAuthStore } from '@/store/useAuthStore';
import { useAlertStore } from '@/store/useAlertStore';

export function PriceAlertModal({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
}) {
  const { format } = useCurrency();
  const user = useAuthStore((s) => s.user);
  const addLocal = useAlertStore((s) => s.addLocal);
  const [email, setEmail] = useState('');
  const [target, setTarget] = useState(
    Math.max(5000, Math.floor(product.price * 0.9))
  );
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!user) {
      toast.error('Please login to create alerts');
      return;
    }
    if (!email.trim()) {
      toast.error('Email required');
      return;
    }
    setSaving(true);
    try {
      const { data } = await axios.post<{
        alert: {
          id: string;
          userId: string;
          productId: string;
          productName: string;
          productImage: string;
          currentPrice: number;
          targetPrice: number;
          email: string;
          createdAt: string;
        };
      }>('/api/alerts', {
        userId: user.uid,
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        currentPrice: product.price,
        targetPrice: target,
        email: email.trim(),
      });
      addLocal(data.alert);
      toast.success('Price alert saved');
      onClose();
    } catch {
      toast.error('Could not save alert');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 24 }}
            className="glass-card relative w-full max-w-md rounded-2xl border border-white/10 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-4 top-4 text-[var(--text-secondary)] hover:text-white"
              onClick={onClose}
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-semibold text-white">🔔 Price alert</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              We will email you when this deal hits your target.
            </p>
            <div className="mt-4 flex gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-white">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-medium text-white">
                  {product.name}
                </p>
                <p className="mt-1 text-sm text-[#6C63FF]">
                  Now: {format(product.price)}
                </p>
              </div>
            </div>
            <label className="mt-4 block text-xs text-[var(--text-secondary)]">
              Target price (PKR)
              <input
                type="number"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white outline-none focus:border-[#6C63FF]/50"
              />
            </label>
            <label className="mt-3 block text-xs text-[var(--text-secondary)]">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={user?.email ?? 'you@example.com'}
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white outline-none focus:border-[#6C63FF]/50"
              />
            </label>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="gradient-btn mt-5 w-full py-3 font-semibold disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Create alert'}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
