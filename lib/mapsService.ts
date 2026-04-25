import axios from 'axios';
import type { NearbyStore } from '@/types';

interface PlaceResult {
  place_id?: string;
  name?: string;
  vicinity?: string;
  geometry?: { location?: { lat: number; lng: number } };
  rating?: number;
  opening_hours?: { open_now?: boolean };
  formatted_phone_number?: string;
}

export async function fetchNearbyPlaces(params: {
  lat: number;
  lng: number;
  radiusKm: number;
  query: string;
}): Promise<NearbyStore[]> {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return [];
  const radiusM = Math.min(Math.round(params.radiusKm * 1000), 50000);
  const q = encodeURIComponent(
    `${params.query} electronics store`.trim() || 'electronics store'
  );
  const location = `${params.lat},${params.lng}`;
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location}&radius=${radiusM}&keyword=${q}&key=${key}`;
  try {
    const { data } = await axios.get<{
      results?: PlaceResult[];
      status: string;
    }>(url, { timeout: 12000 });
    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      return [];
    }
    const results = data.results ?? [];
    return results.slice(0, 12).map((r, idx) => {
      const lat = r.geometry?.location?.lat ?? params.lat;
      const lng = r.geometry?.location?.lng ?? params.lng;
      return {
        name: r.name ?? 'Store',
        address: r.vicinity ?? '',
        distance: 0.5 + idx * 0.35,
        rating: r.rating ?? 4.2,
        phone: r.formatted_phone_number ?? '+92-300-0000000',
        openNow: Boolean(r.opening_hours?.open_now),
        location: { lat, lng },
        placeId: r.place_id ?? `place-${idx}`,
      };
    });
  } catch {
    return [];
  }
}

export function getMockNearbyStores(
  lat: number,
  lng: number,
  query: string
): NearbyStore[] {
  const city =
    lat > 30 && lng < 74
      ? 'Islamabad'
      : lat < 26
        ? 'Karachi'
        : 'Lahore';
  const base: NearbyStore[] = [
    {
      name: `${city} Tech Plaza — ${query.slice(0, 20) || 'Gadgets'}`,
      address: `${city} Blue Area / Saddar`,
      distance: 1.2,
      rating: 4.5,
      phone: '+92-21-111-222-333',
      openNow: true,
      location: { lat: lat + 0.01, lng: lng + 0.01 },
      placeId: 'mock-1',
    },
    {
      name: 'Mobile Mall Official',
      address: `${city} — Ground Floor`,
      distance: 2.4,
      rating: 4.3,
      phone: '+92-300-1234567',
      openNow: false,
      location: { lat: lat - 0.008, lng: lng + 0.015 },
      placeId: 'mock-2',
    },
    {
      name: 'PriceOye Experience Center',
      address: `${city} DHA / Clifton`,
      distance: 3.1,
      rating: 4.7,
      phone: '+92-42-999-8888',
      openNow: true,
      location: { lat: lat + 0.015, lng: lng - 0.012 },
      placeId: 'mock-3',
    },
  ];
  return base;
}
