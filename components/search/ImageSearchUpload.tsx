'use client';

import axios from 'axios';
import { Camera, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import type { Product } from '@/types';
import { useSearchStore } from '@/store/useSearchStore';

export function ImageSearchUpload() {
  const [loading, setLoading] = useState(false);
  const setResults = useSearchStore((s) => s.setResults);
  const setQuery = useSearchStore((s) => s.setQuery);
  const router = useRouter();

  const onDrop = useCallback(
    async (files: File[]) => {
      const file = files[0];
      if (!file) return;
      setLoading(true);
      try {
        const fd = new FormData();
        fd.append('image', file);
        const { data } = await axios.post<{ products: Product[] }>(
          '/api/search-image',
          fd
        );
        setResults(data.products);
        setQuery('Image search');
        router.push(`/search?q=${encodeURIComponent('image-search')}`);
        toast.success('Visual matches loaded');
      } catch {
        toast.error('Image search failed');
      } finally {
        setLoading(false);
      }
    },
    [router, setQuery, setResults]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
    disabled: loading,
  });

  return (
    <div
      {...getRootProps()}
      className={`mx-auto flex w-full max-w-3xl cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 transition ${
        isDragActive
          ? 'border-[#6C63FF] bg-[#6C63FF]/10'
          : 'border-white/15 bg-white/[0.03] hover:border-[#00D9FF]/50'
      }`}
    >
      <input {...getInputProps()} />
      {loading ? (
        <Loader2 className="h-10 w-10 animate-spin text-[#6C63FF]" />
      ) : (
        <Camera className="h-10 w-10 text-[#6C63FF]" />
      )}
      <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">
        Drop a product photo here, or click to upload
      </p>
      <p className="mt-1 text-xs text-white/40">PNG, JPG up to ~2MB recommended</p>
    </div>
  );
}
