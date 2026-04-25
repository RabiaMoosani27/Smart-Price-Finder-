'use client';

import axios from 'axios';
import { motion } from 'framer-motion';
import {
  Bell,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  User,
  X,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { SearchBar } from '@/components/search/SearchBar';
import { useCurrency } from '@/lib/CurrencyContext';
import { useAuthStore } from '@/store/useAuthStore';
import { useWishlistStore } from '@/store/useWishlistStore';

const CURRENCIES = ['PKR', 'USD', 'GBP', 'EUR', 'AED'] as const;

function scrollToStoreLocator() {
  document
    .getElementById('store-locator')
    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const currencyRef = useRef<HTMLDivElement>(null);
  const user = useAuthStore((s) => s.user);
  const items = useWishlistStore((s) => s.items);
  const setWishlist = useWishlistStore((s) => s.setItems);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 100);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!currencyRef.current?.contains(e.target as Node)) {
        setCurrencyOpen(false);
      }
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadWishlist() {
      if (!user) {
        setWishlist([]);
        return;
      }
      try {
        const { data } = await axios.get<{ items: typeof items }>(
          `/api/wishlist?userId=${encodeURIComponent(user.uid)}`
        );
        if (!cancelled) setWishlist(data.items);
      } catch {
        /* ignore */
      }
    }
    void loadWishlist();
    return () => {
      cancelled = true;
    };
  }, [user, setWishlist]);

  const headerBg = scrolled
    ? 'border-b border-white/10 bg-[rgba(10,10,15,0.95)] backdrop-blur-xl'
    : 'bg-transparent';

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${headerBg}`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Zap className="h-7 w-7 text-[#00D9FF]" />
          <span className="gradient-text text-xl font-bold tracking-tight">
            PriceHunt PK
          </span>
          <span className="hidden items-center gap-1 rounded-full border border-[#00F5A0]/40 bg-[#00F5A0]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#00F5A0] sm:inline-flex sm:animate-pulse">
            🔥 LIVE
          </span>
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            scrollToStoreLocator();
          }}
          className="hidden shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:border-[#6C63FF]/40 hover:text-white md:inline-flex"
        >
          <MapPin className="h-4 w-4 text-[#6C63FF]" />
          📍 Nearby Stores
        </button>

        <div className="hidden min-w-0 flex-1 md:block">
          <SearchBar compact />
        </div>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <div className="relative" ref={currencyRef}>
            <button
              type="button"
              onClick={() => setCurrencyOpen((o) => !o)}
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:border-[#6C63FF]/50"
              aria-haspopup="listbox"
              aria-expanded={currencyOpen}
            >
              {currency}
              <ChevronDown className="h-4 w-4 opacity-60" />
            </button>
            {currencyOpen ? (
              <ul
                className="absolute right-0 z-[60] mt-2 min-w-[120px] overflow-hidden rounded-xl border border-white/10 bg-[#12121a] py-1 shadow-xl"
                role="listbox"
              >
                {CURRENCIES.map((c) => (
                  <li key={c}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={currency === c}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-white/10 ${
                        currency === c ? 'text-[#6C63FF]' : 'text-white'
                      }`}
                      onClick={() => {
                        setCurrency(c);
                        setCurrencyOpen(false);
                      }}
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <span className="text-lg" title="Pakistan">
            🇵🇰
          </span>

          <button
            type="button"
            className="relative rounded-xl border border-white/10 bg-white/5 p-2 text-white hover:border-[#6C63FF]/40"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
              3
            </span>
          </button>

          <Link
            href="/wishlist"
            className="relative rounded-xl border border-white/10 bg-white/5 p-2 text-white hover:border-[#6C63FF]/40"
          >
            <Heart className="h-5 w-5" />
            {items.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#FF6B6B] px-1 text-[10px] font-bold text-white">
                {items.length > 9 ? '9+' : items.length}
              </span>
            )}
          </Link>
          <Link
            href="/profile"
            className="gradient-btn flex items-center gap-2 px-4 py-2 text-sm font-medium"
          >
            <User className="h-4 w-4" />
            {user ? 'Profile' : 'Login'}
          </Link>
        </div>

        <button
          type="button"
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0A0F]/98 px-4 py-4 md:hidden">
          <button
            type="button"
            onClick={() => {
              scrollToStoreLocator();
              setMobileOpen(false);
            }}
            className="mb-3 w-full rounded-xl border border-white/10 bg-white/5 py-2 text-sm text-white"
          >
            📍 Nearby Stores
          </button>
          <SearchBar />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`rounded-lg border px-2 py-1 text-xs ${
                    currency === c
                      ? 'border-[#6C63FF] bg-[#6C63FF]/20 text-white'
                      : 'border-white/10 text-[var(--text-secondary)]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <Link
              href="/wishlist"
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
              onClick={() => setMobileOpen(false)}
            >
              Wishlist ({items.length})
            </Link>
            <Link
              href="/profile"
              className="gradient-btn px-4 py-2 text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {user ? 'Profile' : 'Login'}
            </Link>
            <Link
              href="/alerts"
              className="rounded-xl border border-white/10 px-3 py-2 text-sm text-white"
              onClick={() => setMobileOpen(false)}
            >
              Alerts
            </Link>
          </div>
        </div>
      )}
    </motion.header>
  );
}
