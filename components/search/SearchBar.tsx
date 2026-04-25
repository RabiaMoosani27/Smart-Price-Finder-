'use client';

import { Loader2, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDebounce } from '@/hooks/useDebounce';

export function SearchBar({
  initial = '',
  compact = false,
}: {
  initial?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  const [focused, setFocused] = useState(false);
  const [typing, setTyping] = useState(false);
  const [showTry, setShowTry] = useState(false);
  const debounced = useDebounce(q, 400);

  useEffect(() => {
    const t = window.setTimeout(() => setShowTry(true), 2000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (q !== debounced) {
      setTyping(true);
    } else {
      setTyping(false);
    }
  }, [q, debounced]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const t = q.trim();
    if (!t) return;
    router.push(`/search?q=${encodeURIComponent(t)}`);
  }

  function applyTry() {
    const s = 'iPhone 15 Pro';
    setQ(s);
    router.push(`/search?q=${encodeURIComponent(s)}`);
  }

  return (
    <div className="w-full">
      <form
        onSubmit={submit}
        className={`flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-md transition duration-300 ${
          compact ? 'max-w-md' : ''
        } ${
          focused
            ? 'shadow-[0_0_0_2px_#6C63FF] ring-0 border-[#6C63FF]/60'
            : 'focus-within:border-[#6C63FF]/50'
        }`}
      >
        <Search className="h-5 w-5 shrink-0 text-[#6C63FF]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search phones, laptops, headphones..."
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[var(--text-secondary)]"
          aria-label="Search products"
        />
        {typing ? (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#6C63FF]" aria-hidden />
        ) : null}
        <button
          type="submit"
          className="gradient-btn shrink-0 px-4 py-2 text-sm font-medium"
        >
          Search
        </button>
      </form>
      {showTry && !q.trim() ? (
        <button
          type="button"
          onClick={applyTry}
          className="mt-2 text-left text-xs text-[var(--text-secondary)] transition hover:text-[#6C63FF]"
        >
          🔥 Try: iPhone 15 Pro
        </button>
      ) : null}
    </div>
  );
}
