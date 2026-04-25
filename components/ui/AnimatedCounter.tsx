'use client';

import { animate } from 'framer-motion';
import { useEffect, useState } from 'react';

export function AnimatedCounter({
  value,
  suffix = '',
}: {
  value: number;
  suffix?: string;
}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const c = animate(0, value, {
      duration: 1.25,
      ease: 'easeOut',
      onUpdate: (v) => setN(Math.floor(v)),
    });
    return () => c.stop();
  }, [value]);
  return (
    <span className="tabular-nums font-semibold text-white">
      {n.toLocaleString('en-PK')}
      {suffix}
    </span>
  );
}
