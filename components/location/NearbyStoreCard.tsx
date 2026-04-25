'use client';

import { MapPin, Star } from 'lucide-react';
import type { NearbyStore } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';

export function NearbyStoreCard({ store }: { store: NearbyStore }) {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${store.location.lat},${store.location.lng}`;

  return (
    <GlassCard className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center" hover={false}>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-semibold text-white">{store.name}</h4>
          <Badge variant="muted">{store.distance.toFixed(1)} km</Badge>
          {store.openNow ? (
            <Badge variant="success">Open</Badge>
          ) : (
            <Badge variant="accent">Closed</Badge>
          )}
        </div>
        <p className="mt-1 flex items-start gap-1 text-sm text-[var(--text-secondary)]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
          {store.address}
        </p>
        <div className="mt-2 flex items-center gap-2 text-sm text-amber-300">
          <Star className="h-4 w-4 fill-amber-300" />
          {store.rating.toFixed(1)}
          <span className="text-[var(--text-secondary)]">· {store.phone}</span>
        </div>
      </div>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="gradient-btn shrink-0 px-4 py-2 text-center text-sm font-medium"
      >
        Get Directions
      </a>
    </GlassCard>
  );
}
