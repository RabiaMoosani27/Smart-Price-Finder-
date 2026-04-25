import { NextRequest, NextResponse } from 'next/server';
import {
  fetchAndMatchMockFromUrl,
  isAllowedPublicUrl,
} from '@/lib/scraperService';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string };
    const url = body.url?.trim() ?? '';
    if (!url || !isAllowedPublicUrl(url)) {
      return NextResponse.json(
        { error: 'Valid http(s) URL required' },
        { status: 400 }
      );
    }
    const products = await fetchAndMatchMockFromUrl(url);
    return NextResponse.json({ products });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Fetch failed';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
