'use client';

import axios from 'axios';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import type { GlobalPrice, PriceHistory, Product } from '@/types';
import { ComparisonTable } from '@/components/products/ComparisonTable';
import { PriceHistoryChart } from '@/components/products/PriceHistoryChart';
import { StoreCard } from '@/components/products/StoreCard';
import StoreLocator from '@/components/location/StoreLocator';
import { CountrySelector } from '@/components/global/CountrySelector';
import { GlobalPricePanel } from '@/components/global/GlobalPricePanel';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';
import { GlassCard } from '@/components/ui/GlassCard';
import { useCurrency } from '@/lib/CurrencyContext';

const TABS = ['overview', 'history', 'global', 'nearby'] as const;
type Tab = (typeof TABS)[number];

export default function ProductDetailPage() {
  const { format } = useCurrency();
  const params = useParams();
  const searchParams = useSearchParams();
  const rawId = params.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId ?? '';

  const tabParam = searchParams.get('tab') as Tab | null;
  const initialTab: Tab =
    tabParam && TABS.includes(tabParam) ? tabParam : 'overview';

  const [tab, setTab] = useState<Tab>(initialTab);
  const [product, setProduct] = useState<Product | null>(null);
  const [listings, setListings] = useState<Product[]>([]);
  const [history, setHistory] = useState<PriceHistory[]>([]);
  const [globalPrices, setGlobalPrices] = useState<GlobalPrice[]>([]);
  const [cheapestCode, setCheapestCode] = useState<string | null>(null);
  const [countries, setCountries] = useState<string[]>([
    'US', 'UK', 'AE', 'IN', 'CN',
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const t = searchParams.get('tab') as Tab | null;
    if (t && TABS.includes(t)) setTab(t);
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!id) return;
      setLoading(true);
      setError(false);
      try {
        const enc = encodeURIComponent(id);
        const [pRes, hRes] = await Promise.all([
          axios.get<{ product: Product }>(`/api/products/${enc}`),
          axios.get<{ history: PriceHistory[] }>(`/api/products/${enc}/history`),
        ]);
        if (cancelled) return;
        setProduct(pRes.data.product);
        setHistory(hRes.data.history ?? []);
        const nameQ = encodeURIComponent(pRes.data.product?.name ?? '');
        const sRes = await axios.get<{ products: Product[] }>(
          `/api/search?q=${nameQ}&country=ALL&sort=price&minPrice=0&maxPrice=99999999`
        );
        if (cancelled) return;
        setListings(sRes.data.products ?? []);
      } catch {
        if (!cancelled) {
          setError(true);
          setProduct(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id]);

  useEffect(() => {
    if (!id || tab !== 'global') return;
    let cancelled = false;
    (async () => {
      const enc = encodeURIComponent(id);
      const qs = countries.join(',');
      try {
        const { data } = await axios.get<{
          prices: GlobalPrice[];
          cheapestCode: string | null;
        }>(`/api/products/${enc}/global?countries=${encodeURIComponent(qs)}`);
        if (!cancelled) {
          setGlobalPrices(data.prices ?? []);
          setCheapestCode(data.cheapestCode ?? null);
        }
      } catch {
        if (!cancelled) setGlobalPrices([]);
      }
    })();
    return () => { cancelled = true; };
  }, [id, tab, countries]);

  const relatedListings = useMemo(() => {
    if (!product) return [];
    const same = listings.filter((p) => p.name === product.name);
    return same.length ? same : [product];
  }, [listings, product]);

  // Loading state
  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <SkeletonLoader className="h-10 w-2/3" pulses={1} />
        <SkeletonLoader className="mt-6 h-64 w-full" pulses={3} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1,2,3].map(i => (
            <SkeletonLoader key={i} className="h-32 w-full" pulses={1} />
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="glass-card p-10 text-center">
          <p className="text-5xl mb-4">😕</p>
          <h2 className="text-white text-2xl font-bold mb-2">Product Not Found</h2>
          <p className="text-gray-400 mb-6">
            This product doesn't exist or failed to load.
          </p>
          <Link
            href="/search"
            className="inline-block px-6 py-3 rounded-xl text-white font-semibold"
            style={{ background: 'linear-gradient(135deg, #6C63FF, #00D9FF)' }}
          >
            Back to Search
          </Link>
        </div>
      </div>
    );
  }

  const safeRating = product.productRating ?? 0;
  const safeReviews = product.reviewCount ?? 0;
  const safeStore = product.store ?? 'Unknown Store';
  const safePrice = product.price ?? 0;
  const safeImage = product.image?.trim()
    ? product.image
    : 'https://placehold.co/400x400?text=No+Image';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-[var(--text-secondary)]">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/search" className="hover:text-white transition-colors">Search</Link>
        <span className="mx-2">/</span>
        <span className="text-white line-clamp-1">{product.name}</span>
      </nav>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-2">
        {(
          [
            ['overview', '📦 Overview'],
            ['history', '📊 Price History'],
            ['global', '🌍 Global Prices'],
            ['nearby', '📍 Nearby Stores'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition duration-300 ${
              tab === k
                ? 'text-white'
                : 'text-[var(--text-secondary)] hover:text-white'
            }`}
            style={
              tab === k
                ? { background: 'linear-gradient(135deg, #6C63FF40, #00D9FF40)', border: '1px solid #6C63FF60' }
                : { border: '1px solid transparent' }
            }
          >
            {label}
          </button>
        ))}
      </div>

      <ErrorBoundary>
        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-8 lg:grid-cols-2"
            >
              {/* Product Image */}
              <GlassCard className="flex items-center justify-center p-6" hover={false}>
                <div className="relative aspect-square w-full max-w-md">
                  <Image
                    src={safeImage}
                    alt={product.name}
                    fill
                    className="object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://placehold.co/400x400?text=No+Image';
                    }}
                    unoptimized
                  />
                </div>
              </GlassCard>

              {/* Product Info */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{ background: 'rgba(108,99,255,0.2)', color: '#6C63FF' }}
                  >
                    {product.category ?? 'Electronics'}
                  </span>
                  <span
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{ background: 'rgba(0,217,255,0.2)', color: '#00D9FF' }}
                  >
                    {product.brand ?? ''}
                  </span>
                </div>

                <h1 className="text-2xl font-bold text-white md:text-3xl mb-3">
                  {product.name}
                </h1>

                {/* Rating row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <span key={i} className={i <= Math.floor(safeRating) ? 'text-yellow-400' : 'text-gray-600'}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-white font-medium">
                    {safeRating.toFixed(1)}
                  </span>
                  <span className="text-gray-400 text-sm">
                    ({safeReviews.toLocaleString()} reviews)
                  </span>
                  <span className="text-gray-500 text-sm">· {safeStore}</span>
                </div>

                {/* Price */}
                <div
                  className="p-4 rounded-2xl mb-6"
                  style={{ background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.3)' }}
                >
                  <p className="text-gray-400 text-sm mb-1">Best Price Available</p>
                  <p className="text-4xl font-bold" style={{ color: '#6C63FF' }}>
                    {format(safePrice)}
                  </p>
                  {product.shippingCost === 0 && (
                    <p className="text-green-400 text-sm mt-1">✓ Free Shipping</p>
                  )}
                  {product.couponCode && (
                    <div
                      className="mt-2 inline-block text-xs px-3 py-1 rounded-lg"
                      style={{ background: 'rgba(255,193,7,0.2)', color: '#FFC107' }}
                    >
                      🏷️ Coupon: {product.couponCode}
                    </div>
                  )}
                </div>

                {/* Store listings */}
                <div className="space-y-3">
                  <h3 className="text-white font-semibold text-sm mb-2">
                    Available at {relatedListings.length} stores
                  </h3>
                  {relatedListings.slice(0, 5).map((p, i) => (
                    <StoreCard key={p.id ?? i} product={p} />
                  ))}
                  {relatedListings.length > 5 && (
                    <p className="text-gray-500 text-sm text-center">
                      +{relatedListings.length - 5} more stores available
                    </p>
                  )}
                </div>

                {/* Action buttons */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => {
                      const q = encodeURIComponent(product.name + ' buy online');
                      window.open(`https://www.google.com/search?q=${q}`, '_blank');
                    }}
                    className="flex-1 py-3 rounded-xl text-white font-semibold transition-all hover:opacity-90 hover:scale-[1.02]"
                    style={{ background: 'linear-gradient(135deg, #6C63FF, #00D9FF)' }}
                  >
                    Find Best Deal →
                  </button>
                  <button
                    onClick={() => setTab('nearby')}
                    className="px-4 py-3 rounded-xl font-medium transition-all hover:bg-white/10"
                    style={{ border: '1px solid rgba(255,255,255,0.15)', color: '#A0A0B0' }}
                  >
                    📍 Nearby
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Comparison Table */}
            {relatedListings.length > 1 && (
              <div className="mt-10">
                <h2 className="mb-4 text-lg font-semibold text-white">
                  📊 Side-by-side Comparison
                </h2>
                <ComparisonTable products={relatedListings} />
              </div>
            )}
          </>
        )}

        {/* PRICE HISTORY TAB */}
        {tab === 'history' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {history.length > 0 ? (
              <PriceHistoryChart history={history} />
            ) : (
              <div className="glass-card p-10 text-center">
                <p className="text-4xl mb-3">📊</p>
                <p className="text-white font-semibold mb-1">No History Available</p>
                <p className="text-gray-400 text-sm">Price history will appear here once tracked.</p>
              </div>
            )}
          </motion.div>
        )}

        {/* GLOBAL PRICES TAB */}
        {tab === 'global' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <CountrySelector selected={countries} onChange={setCountries} multi />
            {globalPrices.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {globalPrices.map((gp) => (
                  <GlobalPricePanel
                    key={gp.countryCode}
                    gp={gp}
                    cheapest={gp.countryCode === cheapestCode}
                  />
                ))}
              </div>
            ) : (
              <div className="glass-card p-10 text-center">
                <p className="text-4xl mb-3">🌍</p>
                <p className="text-white font-semibold">Loading global prices...</p>
              </div>
            )}
          </motion.div>
        )}

        {/* NEARBY STORES TAB */}
        {tab === 'nearby' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <StoreLocator productName={product.name} />
          </motion.div>
        )}
      </ErrorBoundary>
    </div>
  );
}