'use client';

import axios from 'axios';
import { Link2, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import type { Product } from '@/types';
import { useSearchStore } from '@/store/useSearchStore';

export function URLSearchInput() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const setResults = useSearchStore((s) => s.setResults);
  const setQuery = useSearchStore((s) => s.setQuery);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) {
      toast.error('Paste a product URL');
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post<{ products: Product[] }>(
        '/api/search-url',
        { url: url.trim() }
      );
      setResults(data.products);
      setQuery(`URL: ${url.slice(0, 40)}…`);
      router.push(`/search?q=${encodeURIComponent('url-search')}`);
      toast.success('Similar deals loaded');
    } catch (err) {
      const msg =
        axios.isAxiosError(err) && err.response?.data
          ? String((err.response.data as { error?: string }).error)
          : 'Could not fetch URL';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-3xl flex-col gap-3 sm:flex-row"
    >
      <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
        <Link2 className="h-5 w-5 text-[#00D9FF]" />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://www.daraz.pk/..."
          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[var(--text-secondary)]"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="gradient-btn flex items-center justify-center gap-2 px-6 py-3 font-medium disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        Analyze URL
      </button>
    </form>
  );
}
