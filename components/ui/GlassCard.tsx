'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={
        hover
          ? {
              y: -4,
              boxShadow: '0 20px 60px rgba(108,99,255,0.3)',
            }
          : undefined
      }
      className={`glass-card relative overflow-hidden border border-white/10 bg-[var(--glass-bg)] backdrop-blur-[20px] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-[#6C63FF]/10 via-transparent to-[#00D9FF]/10" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
