import type { ReactNode } from 'react';

type Variant = 'primary' | 'success' | 'accent' | 'muted' | 'hot';

const variants: Record<Variant, string> = {
  primary: 'bg-[#6C63FF]/20 text-[#B8B3FF] border-[#6C63FF]/40',
  success: 'bg-[#00F5A0]/15 text-[#00F5A0] border-[#00F5A0]/35',
  accent: 'bg-[#FF6B6B]/15 text-[#FF9B9B] border-[#FF6B6B]/35',
  muted: 'bg-white/5 text-[var(--text-secondary)] border-white/10',
  hot: 'bg-red-500/20 text-red-300 border-red-500/40',
};

export function Badge({
  children,
  variant = 'muted',
  className = '',
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
