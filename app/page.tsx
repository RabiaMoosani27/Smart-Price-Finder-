'use client';

import { animate, motion } from 'framer-motion';
import {
  BarChart3,
  ChevronDown,
  Image as ImageIcon,
  Link2,
  Search,
  ShoppingBag,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ImageSearchUpload } from '@/components/search/ImageSearchUpload';
import { SearchBar } from '@/components/search/SearchBar';
import { URLSearchInput } from '@/components/search/URLSearchInput';
import { DealOfTheDay } from '@/components/ui/DealOfTheDay';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import StoreLocator from '@/components/location/StoreLocator';
import { getAllMockProducts, getDealOfTheDayProducts } from '@/lib/mockData';

const TRENDING = [
  'iPhone 15 Pro',
  'Samsung S24 Ultra',
  'MacBook Air M3',
  'PlayStation 5',
  'AirPods Pro 2',
  'OnePlus 12',
  'Dell XPS 15',
  'iPad Pro',
  'Canon R50',
  'Sony WH-1000XM5',
];

const deals = getDealOfTheDayProducts();
const COMPARE_POOL = getAllMockProducts().slice(0, 10);

function scrollToStoreLocator() {
  document
    .getElementById('store-locator')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function HomeFloatingDock() {
  const [showScroll, setShowScroll] = useState(false);
  useEffect(() => {
    const on = () => setShowScroll(window.scrollY > 300);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[88] flex flex-col items-end gap-3">
      {showScroll ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0F]/95 text-lg shadow-lg backdrop-blur-md transition hover:border-[#6C63FF]/50 hover:shadow-[0_0_20px_rgba(108,99,255,0.35)]"
          aria-label="Scroll to top"
        >
          ⬆️
        </button>
      ) : null}
      <button
        type="button"
        onClick={scrollToStoreLocator}
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#6C63FF]/30 to-[#00D9FF]/20 text-lg shadow-lg backdrop-blur-md transition hover:scale-105"
        aria-label="Find stores near you"
      >
        📍
      </button>
    </div>
  );
}

function HomeStatsSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [v1, setV1] = useState(0);
  const [v2, setV2] = useState(0);
  const [v3, setV3] = useState(0);
  const [v4, setV4] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const c1 = animate(0, 2_500_000, {
      duration: 1.8,
      onUpdate: (n) => setV1(Math.floor(n)),
    });
    const c2 = animate(0, 50, {
      duration: 1.2,
      onUpdate: (n) => setV2(Math.floor(n)),
    });
    const c3 = animate(0, 2.3, {
      duration: 1.5,
      onUpdate: (n) => setV3(Number(n.toFixed(1))),
    });
    const c4 = animate(0, 190, {
      duration: 1.4,
      onUpdate: (n) => setV4(Math.floor(n)),
    });
    return () => {
      c1.stop();
      c2.stop();
      c3.stop();
      c4.stop();
    };
  }, [visible]);

  return (
    <section ref={ref} className="py-14">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Products Tracked',
            value: v1.toLocaleString('en-PK'),
            suffix: '+',
            sub: '2,500,000+',
          },
          {
            label: 'Supported Stores',
            value: String(v2),
            suffix: '+',
            sub: '50+',
          },
          {
            label: 'Saved by Users',
            value: `PKR ${v3.toFixed(1)}B`,
            suffix: '+',
            sub: 'PKR 2.3B+',
          },
          {
            label: 'Countries Covered',
            value: String(v4),
            suffix: '+',
            sub: '190+',
          },
        ].map((s) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 text-center"
          >
            <p className="text-3xl font-bold text-[#6C63FF] md:text-4xl">
              {visible ? (
                <>
                  {s.value}
                  {s.suffix}
                </>
              ) : (
                '—'
              )}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{s.label}</p>
            <p className="mt-1 text-xs text-white/30">{s.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function HomeQuickCompare() {
  const router = useRouter();
  const [a, setA] = useState(COMPARE_POOL[0]?.id ?? '');
  const [b, setB] = useState(COMPARE_POOL[1]?.id ?? '');

  function compareNow() {
    const pa = COMPARE_POOL.find((p) => p.id === a);
    const pb = COMPARE_POOL.find((p) => p.id === b);
    if (!pa || !pb) return;
    router.push(
      `/search?q=${encodeURIComponent(`${pa.name} vs ${pb.name}`)}`
    );
  }

  return (
    <div className="glass-card mx-auto my-8 max-w-2xl p-6">
      <h3 className="text-lg font-bold text-white">⚡ Quick Compare</h3>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        Select 2 products to compare prices instantly
      </p>
      <div className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <select
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none"
        >
          {COMPARE_POOL.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name.slice(0, 48)}
            </option>
          ))}
        </select>
        <span className="text-center text-sm font-bold text-[#00D9FF]">VS</span>
        <select
          value={b}
          onChange={(e) => setB(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none"
        >
          {COMPARE_POOL.map((p) => (
            <option key={`b-${p.id}`} value={p.id}>
              {p.name.slice(0, 48)}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        onClick={compareNow}
        className="gradient-btn mt-6 w-full py-3 font-semibold"
      >
        Compare Now →
      </button>
    </div>
  );
}

type Tab = 'text' | 'url' | 'image';

export default function HomePage() {
  const [tab, setTab] = useState<Tab>('text');

  return (
    <div className="overflow-x-hidden">
      <section className="relative flex min-h-[calc(100vh-72px)] flex-col justify-center px-4 pb-16 pt-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              'linear-gradient(135deg, #6C63FF 0%, #00D9FF 50%, #FF6B6B 100%)',
            filter: 'blur(80px)',
            transform: 'scale(1.1) translateY(-10%)',
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[#0A0A0F]/80" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => {
            const left = `${(i * 17 + 7) % 92}%`;
            const top = `${(i * 23 + 11) % 85}%`;
            const duration = 4 + (i % 5);
            const delay = 1 + (i % 8);
            return (
              <div
                key={i}
                className="particle"
                style={{
                  left,
                  top,
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
        </div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            Find Any Product.
            <br />
            <span className="gradient-text">Best Price. Anywhere.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mx-auto mt-4 max-w-2xl text-[var(--text-secondary)] md:text-lg"
          >
            Compare prices across 50+ stores in Pakistan and worldwide
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mx-auto mt-8 flex flex-wrap justify-center gap-3"
          >
            {(
              [
                { id: 'text' as const, label: '🔍 Text Search', Icon: Search },
                { id: 'url' as const, label: '🔗 Paste URL', Icon: Link2 },
                { id: 'image' as const, label: '📸 Upload Image', Icon: ImageIcon },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setTab(btn.id)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition duration-300 ${
                  tab === btn.id
                    ? 'border-white/30 bg-white/15 text-white shadow-[0_0_30px_rgba(108,99,255,0.35)]'
                    : 'border-white/10 bg-white/5 text-[var(--text-secondary)] hover:border-[#6C63FF]/40 hover:text-white'
                }`}
              >
                <btn.Icon className="h-4 w-4" />
                {btn.label}
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-8 max-w-3xl"
          >
            {tab === 'text' && <SearchBar />}
            {tab === 'url' && <URLSearchInput />}
            {tab === 'image' && <ImageSearchUpload />}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 text-sm md:grid-cols-4 md:text-base"
          >
            <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-4 backdrop-blur-md">
              <AnimatedCounter value={2_000_000} suffix="+" />
              <p className="mt-1 text-[var(--text-secondary)]">Products indexed</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-4 backdrop-blur-md">
              <AnimatedCounter value={50} suffix="+" />
              <p className="mt-1 text-[var(--text-secondary)]">Stores</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-4 backdrop-blur-md">
              <AnimatedCounter value={190} suffix="+" />
              <p className="mt-1 text-[var(--text-secondary)]">Countries</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 px-3 py-4 backdrop-blur-md">
              <p className="text-lg font-bold text-[#00F5A0]">Live</p>
              <p className="mt-1 text-[var(--text-secondary)]">Price feeds</p>
            </div>
          </motion.div>

          <motion.div
            className="mt-12 flex flex-col items-center gap-1 text-[var(--text-secondary)]"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </div>
      </section>

      <ErrorBoundary>
        <DealOfTheDay deals={deals} />
      </ErrorBoundary>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            🔥 Trending Now
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {TRENDING.map((t) => (
              <Link
                key={t}
                href={`/search?q=${encodeURIComponent(t)}`}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[var(--text-secondary)] transition duration-300 hover:border-[#6C63FF]/50 hover:text-white"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4">
        <HomeQuickCompare />
        <HomeStatsSection />
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Search',
              desc: 'Text, product URL, ya image — teeno se hunt shuru.',
              Icon: Search,
            },
            {
              step: '02',
              title: 'Compare',
              desc: 'Stores, shipping, ratings, aur history — ek nazar mein.',
              Icon: BarChart3,
            },
            {
              step: '03',
              title: 'Buy Smart',
              desc: 'Alerts + global prices — waqt par decide karein.',
              Icon: ShoppingBag,
            },
          ].map((c) => (
            <motion.div
              key={c.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="glass-card p-6"
            >
              <p className="text-sm font-semibold text-[#00D9FF]">{c.step}</p>
              <c.Icon className="mt-3 h-8 w-8 text-[#6C63FF]" />
              <h3 className="mt-3 text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="store-locator"
        className="scroll-mt-28 px-6 py-20"
      >
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            📍 Find Stores Near You
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[var(--text-secondary)]">
            Locate the nearest electronics and mobile stores in your city
          </p>
        </div>
        <div className="mx-auto mt-10 max-w-6xl">
          <StoreLocator />
        </div>
      </section>

      <section className="py-8">
        <div className="relative overflow-hidden border-y border-white/10 bg-black/20 py-6">
          <div className="marquee-track gap-10 text-sm font-medium text-[var(--text-secondary)]">
            {[
              'Daraz',
              'PriceOye',
              'Telemart',
              'Amazon',
              'eBay',
              'AliExpress',
              'Noon',
              'Homeshopping',
              'Symbios',
              'iShopping',
              'Daraz',
              'PriceOye',
              'Telemart',
              'Amazon',
              'eBay',
              'AliExpress',
              'Noon',
              'Homeshopping',
              'Symbios',
              'iShopping',
            ].map((name, i) => (
              <span key={`${name}-${i}`} className="mx-6 whitespace-nowrap">
                {name} <span className="text-white/20">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="glass-card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white md:text-3xl">
                🌍 Compare Prices in 190 Countries
              </h2>
              <p className="mt-3 max-w-xl text-[var(--text-secondary)]">
                🇺🇸🇬🇧🇦🇪🇨🇳🇮🇳🇩🇪🇦🇺🇨🇦🇸🇦🇹🇷 — select any region and see live
                prices in local currency auto-converted to PKR.
              </p>
            </div>
            <Link
              href="/product/ph-macbook-air-m3-symbios?tab=global"
              className="gradient-btn shrink-0 px-8 py-4 text-center font-semibold"
            >
              Try Global Compare →
            </Link>
          </div>
        </div>
      </section>

      <HomeFloatingDock />
    </div>
  );
}
