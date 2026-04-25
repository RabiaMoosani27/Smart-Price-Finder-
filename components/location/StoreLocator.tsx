'use client';

import {
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import { useState } from 'react';

export interface LocatorStore {
  id: number | string;
  name: string;
  address: string;
  distance: number;
  rating: number;
  phone: string;
  openNow: boolean;
  type: string;
  location: { lat: number; lng: number };
}

const MOCK_STORES: LocatorStore[] = [
  {
    id: 1,
    name: 'Hafeez Center',
    address: 'Main Boulevard Gulberg, Lahore',
    distance: 1.2,
    rating: 4.5,
    phone: '+92-42-35761234',
    openNow: true,
    type: 'Electronics Mall',
    location: { lat: 31.5204, lng: 74.3587 },
  },
  {
    id: 2,
    name: 'Hall Road Market',
    address: 'Hall Road, Lahore',
    distance: 2.1,
    rating: 4.2,
    phone: '+92-42-37236000',
    openNow: true,
    type: 'Mobile Market',
    location: { lat: 31.5497, lng: 74.3436 },
  },
  {
    id: 3,
    name: 'Saddar Electronics',
    address: 'Saddar Bazaar, Karachi',
    distance: 0.8,
    rating: 4.4,
    phone: '+92-21-32411234',
    openNow: false,
    type: 'Electronics',
    location: { lat: 24.8607, lng: 67.0011 },
  },
  {
    id: 4,
    name: 'Bolton Market',
    address: 'Bolton Street, Karachi',
    distance: 1.5,
    rating: 3.9,
    phone: '+92-21-32456789',
    openNow: true,
    type: 'Mobile Market',
    location: { lat: 24.8553, lng: 67.0104 },
  },
  {
    id: 5,
    name: 'Rehman Electronics',
    address: 'Blue Area, Islamabad',
    distance: 3.2,
    rating: 4.3,
    phone: '+92-51-2890123',
    openNow: true,
    type: 'Electronics',
    location: { lat: 33.7294, lng: 73.0931 },
  },
  {
    id: 6,
    name: 'Karyana Market',
    address: 'G-9 Markaz, Islamabad',
    distance: 4.1,
    rating: 4.1,
    phone: '+92-51-2345678',
    openNow: true,
    type: 'Mobile Accessories',
    location: { lat: 33.6844, lng: 73.0479 },
  },
  {
    id: 7,
    name: 'Clifton Electronics',
    address: 'Clifton Block 5, Karachi',
    distance: 2.8,
    rating: 4.6,
    phone: '+92-21-35876543',
    openNow: false,
    type: 'Premium Electronics',
    location: { lat: 24.8138, lng: 67.03 },
  },
  {
    id: 8,
    name: 'Liberty Market Electronics',
    address: 'Liberty Market, Lahore',
    distance: 1.9,
    rating: 4.0,
    phone: '+92-42-35761111',
    openNow: true,
    type: 'Electronics',
    location: { lat: 31.5089, lng: 74.3412 },
  },
];

function normalizeApiStore(raw: unknown): LocatorStore | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as Record<string, unknown>;
  const loc = o.location as Record<string, unknown> | undefined;
  const lat = Number(loc?.lat);
  const lng = Number(loc?.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  const dist = o.distance;
  const distance =
    typeof dist === 'number'
      ? dist
      : typeof dist === 'string'
        ? Number.parseFloat(dist)
        : 1;
  return {
    id: (o.id as string | number) ?? `${lat}-${lng}`,
    name: String(o.name ?? 'Store'),
    address: String(o.address ?? ''),
    distance: Number.isFinite(distance) ? distance : 1,
    rating: Number(o.rating ?? 4),
    phone: String(o.phone ?? 'Call for info'),
    openNow: Boolean(o.openNow),
    type: String(o.type ?? 'Electronics Store'),
    location: { lat, lng },
  };
}

interface StoreLocatorProps {
  productName?: string;
}

export default function StoreLocator({ productName }: StoreLocatorProps) {
  const [locating, setLocating] = useState(false);
  const [located, setLocated] = useState(false);
  const [userCity, setUserCity] = useState('');
  const [stores, setStores] = useState<LocatorStore[]>([]);
  const [selectedStore, setSelectedStore] = useState<number | string | null>(null);
  const [error, setError] = useState('');

  const findStores = async () => {
    setLocating(true);
    setError('');
    try {
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            timeout: 10000,
          });
        }
      );
      const { latitude, longitude } = position.coords;
      try {
        const productQ = productName
          ? `&q=${encodeURIComponent(productName)}`
          : '';
        const res = await fetch(
          `/api/stores/nearby?lat=${latitude}&lng=${longitude}&radius=10${productQ}`
        );
        const data = (await res.json()) as { stores?: unknown[] };
        const rawList = data.stores ?? [];
        const mapped = rawList
          .map((s) => normalizeApiStore(s))
          .filter(Boolean) as LocatorStore[];
        setStores(mapped.length > 0 ? mapped : MOCK_STORES);
      } catch {
        setStores(MOCK_STORES);
      }
      setLocated(true);
      setUserCity('Your Area');
    } catch {
      setError('Location access denied. Showing all Pakistan stores.');
      setStores(MOCK_STORES);
      setLocated(true);
    } finally {
      setLocating(false);
    }
  };

  const getDirections = (store: LocatorStore) => {
    const dest = productName
      ? `${encodeURIComponent(productName + ' ' + store.name)}`
      : `${store.location.lat},${store.location.lng}`;
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${dest}`,
      '_blank'
    );
  };

  const openInMaps = (store: LocatorStore) => {
    const query = productName
      ? encodeURIComponent(`${productName} ${store.name} ${store.address}`)
      : encodeURIComponent(`${store.name} ${store.address}`);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      '_blank'
    );
  };

  const searchOnMaps = () => {
    const query = productName
      ? encodeURIComponent(`${productName} store near me`)
      : encodeURIComponent('electronics store near me Pakistan');
    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
  };

  return (
    <div className="mx-auto max-w-6xl">
      {!located ? (
        <div className="flex flex-col items-center gap-6 py-16">
          {/* Icon */}
          <div className="flex h-24 w-24 animate-pulse items-center justify-center rounded-full bg-purple-500/20">
            <MapPin size={48} className="text-purple-400" />
          </div>

          {/* Title */}
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-bold text-white">
              {productName
                ? `Find "${productName}" Stores Near You`
                : 'Find Stores Near You'}
            </h3>
            <p className="text-gray-400">
              {productName
                ? `Locate nearby stores selling ${productName}`
                : 'Allow location access to find nearby electronics stores'}
            </p>
          </div>

          {error ? <p className="text-sm text-red-400">{error}</p> : null}

          {/* Main location button */}
          <button
            type="button"
            onClick={() => void findStores()}
            disabled={locating}
            className="flex items-center gap-3 rounded-2xl px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-70"
            style={{
              background: locating
                ? '#333'
                : 'linear-gradient(135deg, #6C63FF, #00D9FF)',
            }}
          >
            <Navigation size={24} className={locating ? 'animate-spin' : ''} />
            {locating ? 'Getting your location...' : 'Find Nearby Stores'}
          </button>

          {/* Google Maps fallback */}
          <button
            type="button"
            onClick={searchOnMaps}
            className="flex items-center gap-2 text-sm text-gray-400 underline hover:text-white transition-colors"
          >
            <ExternalLink size={14} />
            {productName
              ? `Search "${productName}" on Google Maps instead`
              : 'Search on Google Maps instead'}
          </button>

          <p className="text-sm text-gray-500">
            📍 Works best in Karachi, Lahore, Islamabad
          </p>
        </div>
      ) : (
        <div>
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">
                📍 {stores.length} Stores Found
                {userCity ? ` near ${userCity}` : ''}
              </h3>
              {productName && (
                <p className="text-sm text-gray-400 mt-1">
                  Showing stores that may sell{' '}
                  <span className="text-purple-400 font-medium">
                    {productName}
                  </span>
                </p>
              )}
            </div>
            <div className="flex items-center gap-3">
              {productName && (
                <button
                  type="button"
                  onClick={searchOnMaps}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg text-cyan-400 transition-all hover:bg-cyan-400/10"
                  style={{ border: '1px solid rgba(0,217,255,0.3)' }}
                >
                  <ExternalLink size={12} />
                  View on Maps
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setLocated(false);
                  setStores([]);
                  setSelectedStore(null);
                }}
                className="text-sm text-purple-400 underline hover:text-purple-300"
              >
                Search Again
              </button>
            </div>
          </div>

          {/* Store Cards Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stores.map((store) => (
              <div
                key={String(store.id)}
                role="button"
                tabIndex={0}
                onClick={() =>
                  setSelectedStore(
                    selectedStore === store.id ? null : store.id
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStore(
                      selectedStore === store.id ? null : store.id
                    );
                  }
                }}
                className="glass-card cursor-pointer p-5 transition-all duration-300 hover:scale-[1.02]"
                style={{
                  border:
                    selectedStore === store.id
                      ? '1px solid #6C63FF'
                      : '1px solid rgba(255,255,255,0.1)',
                  boxShadow:
                    selectedStore === store.id
                      ? '0 0 30px rgba(108,99,255,0.3)'
                      : 'none',
                }}
              >
                {/* Store Header */}
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-white">
                      {store.name}
                    </h4>
                    <span className="mt-1 inline-block rounded-full bg-purple-500/20 px-2 py-0.5 text-xs text-purple-300">
                      {store.type}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      store.openNow
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {store.openNow ? '🟢 Open' : '🔴 Closed'}
                  </span>
                </div>

                {/* Address */}
                <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
                  <MapPin size={14} />
                  <span>{store.address}</span>
                </div>

                {/* Distance + Rating */}
                <div className="mb-3 flex items-center gap-4">
                  <span className="text-sm font-medium text-cyan-400">
                    📍 {store.distance} km away
                  </span>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-white">
                      {store.rating}
                    </span>
                  </div>
                </div>

                {/* Product badge */}
                {productName && (
                  <div
                    className="mb-3 text-xs px-2 py-1 rounded-lg inline-block"
                    style={{
                      background: 'rgba(0,245,160,0.1)',
                      color: '#00F5A0',
                      border: '1px solid rgba(0,245,160,0.2)',
                    }}
                  >
                    May sell: {productName}
                  </div>
                )}

                {/* Expanded phone */}
                {selectedStore === store.id && (
                  <div className="mt-3 border-t border-white/10 pt-3">
                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
                      <Phone size={14} />
                      <span>{store.phone}</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      getDirections(store);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-sm font-medium text-white transition-all hover:opacity-90"
                    style={{
                      background: 'linear-gradient(135deg, #6C63FF, #00D9FF)',
                    }}
                  >
                    <Navigation size={14} />
                    Get Directions
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openInMaps(store);
                    }}
                    className="rounded-xl border border-white/20 px-3 py-2 text-gray-300 transition-all hover:border-purple-500"
                  >
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}