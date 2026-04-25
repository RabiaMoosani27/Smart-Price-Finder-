'use client';

import { AnimatePresence, motion } from 'framer-motion';
import type { Product } from '@/types';
import { ProductCard } from '@/components/products/ProductCard';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

export function ProductGrid({
  products,
  loading,
  columns = 'grid',
  sortKey = 'default',
}: {
  products: Product[];
  loading: boolean;
  columns?: 'grid' | 'list';
  sortKey?: string;
}) {
  const gridClass =
    columns === 'list'
      ? 'grid grid-cols-1 gap-6'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3';

  if (loading) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-card rounded-2xl p-4">
            <SkeletonLoader className="mb-4 h-48 w-full rounded-xl" pulses={1} />
            <SkeletonLoader className="h-4 w-3/4" pulses={1} />
            <SkeletonLoader className="mt-2 h-4 w-1/2" pulses={1} />
            <SkeletonLoader className="mt-4 h-10 w-full" pulses={1} />
          </div>
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 py-20 text-center text-[var(--text-secondary)]">
        No products match your filters. Try resetting filters or broadening your search.
      </div>
    );
  }

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={sortKey}
        layout
        initial={{ opacity: 0.85 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className={gridClass}
      >
        {products.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
