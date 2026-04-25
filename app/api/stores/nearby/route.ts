import { NextResponse } from 'next/server';

interface GooglePlaceResult {
  name?: string;
  vicinity?: string;
  rating?: number;
  opening_hours?: { open_now?: boolean };
  geometry?: { location?: { lat: number; lng: number } };
}

interface GoogleNearbyResponse {
  results?: GooglePlaceResult[];
  status?: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

  if (GOOGLE_MAPS_API_KEY && lat && lng) {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=10000&type=electronics_store&key=${GOOGLE_MAPS_API_KEY}`,
        { next: { revalidate: 0 } }
      );
      const data = (await response.json()) as GoogleNearbyResponse;
      if (data.results && data.results.length > 0) {
        const stores = data.results.slice(0, 8).map((place, i) => {
          const loc = place.geometry?.location;
          return {
            id: i + 1,
            name: place.name ?? 'Store',
            address: place.vicinity ?? '',
            distance: Number((Math.random() * 5 + 0.5).toFixed(1)),
            rating: place.rating ?? 4.0,
            phone: 'Call for info',
            openNow: place.opening_hours?.open_now ?? true,
            type: 'Electronics Store',
            location: {
              lat: loc?.lat ?? Number(lat),
              lng: loc?.lng ?? Number(lng),
            },
          };
        });
        return NextResponse.json({ stores });
      }
    } catch {
      /* fall through */
    }
  }

  return NextResponse.json({ stores: [] });
}
