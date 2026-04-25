'use client';

import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { SkeletonLoader } from '@/components/ui/SkeletonLoader';

const defaultCenter = { lat: 24.8607, lng: 67.0011 };

export function MapView({
  center = defaultCenter,
  markers,
}: {
  center?: { lat: number; lng: number };
  markers: Array<{ lat: number; lng: number; title: string }>;
}) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? '';
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'pricehunt-google-maps',
    googleMapsApiKey: apiKey,
  });

  if (!apiKey || loadError) {
    return (
      <div className="flex h-[360px] items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.03] text-center text-sm text-[var(--text-secondary)]">
        Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to show the live map. Store list below
        still works with demo data.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="h-[360px] rounded-2xl border border-white/10 p-6">
        <SkeletonLoader className="h-full w-full rounded-xl" pulses={3} />
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerClassName="h-[360px] w-full rounded-2xl overflow-hidden border border-white/10"
      center={center}
      zoom={12}
      options={{
        styles: [
          { elementType: 'geometry', stylers: [{ color: '#1d1d29' }] },
          { elementType: 'labels.text.stroke', stylers: [{ color: '#1d1d29' }] },
          { elementType: 'labels.text.fill', stylers: [{ color: '#9ca5b3' }] },
        ],
      }}
    >
      {markers.map((m, i) => (
        <Marker key={`${m.lat}-${m.lng}-${i}`} position={m} title={m.title} />
      ))}
    </GoogleMap>
  );
}
