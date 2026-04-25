'use client';

import type { Product } from '@/types';
import { useCurrency } from '@/lib/CurrencyContext';

export function ComparisonTable({ products }: { products: Product[] }) {
  const { format } = useCurrency();
  const rows = [...products].sort((a, b) => a.price - b.price);
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-white/5 text-[var(--text-secondary)]">
          <tr>
            <th className="px-4 py-3 font-medium">Store</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium">Ship</th>
            <th className="px-4 py-3 font-medium">Delivery</th>
            <th className="px-4 py-3 font-medium">Seller</th>
            <th className="px-4 py-3 font-medium">Stock</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr
              key={p.id}
              className="border-t border-white/10 bg-white/[0.02] hover:bg-white/[0.04]"
            >
              <td className="px-4 py-3 font-medium text-white">
                {p.store}
                {p.isBestValue && (
                  <span className="ml-2 text-xs text-[#00F5A0]">★ Best</span>
                )}
              </td>
              <td className="px-4 py-3 text-[#6C63FF]">{format(p.price)}</td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">
                {p.shippingCost === 0 ? 'Free' : format(p.shippingCost)}
              </td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">
                {p.deliveryTime}
              </td>
              <td className="px-4 py-3 text-[var(--text-secondary)]">
                {p.sellerRating.toFixed(1)} / 5
              </td>
              <td className="px-4 py-3">
                {p.inStock ? (
                  <span className="text-[#00F5A0]">In stock ({p.stockCount})</span>
                ) : (
                  <span className="text-[#FF6B6B]">No</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
