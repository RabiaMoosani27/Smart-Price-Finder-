import { NextRequest, NextResponse } from 'next/server';
import type { GlobalPrice } from '@/types';
import { convertWithHardcodedRates } from '@/lib/currencyService';
import { getProductById } from '@/lib/mockData';

const COUNTRY_META: Record<
  string,
  { name: string; flag: string; currency: string; store: string; mult: number }
> = {
  US: { name: 'United States', flag: '🇺🇸', currency: 'USD', store: 'Amazon US', mult: 1 / 280 },
  UK: { name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', store: 'Amazon UK', mult: 1 / 355 },
  AE: { name: 'United Arab Emirates', flag: '🇦🇪', currency: 'AED', store: 'Noon AE', mult: 1 / 76 },
  CN: { name: 'China', flag: '🇨🇳', currency: 'CNY', store: 'AliExpress', mult: 1 / 39 },
  IN: { name: 'India', flag: '🇮🇳', currency: 'INR', store: 'Flipkart', mult: 1 / 3.4 },
  DE: { name: 'Germany', flag: '🇩🇪', currency: 'EUR', store: 'Amazon DE', mult: 1 / 305 },
  AU: { name: 'Australia', flag: '🇦🇺', currency: 'AUD', store: 'Amazon AU', mult: 1 / 185 },
  CA: { name: 'Canada', flag: '🇨🇦', currency: 'CAD', store: 'Amazon CA', mult: 1 / 210 },
  SA: { name: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR', store: 'Noon SA', mult: 1 / 75 },
  TR: { name: 'Turkey', flag: '🇹🇷', currency: 'TRY', store: 'Hepsiburada', mult: 1 / 9 },
};

export async function GET(
  req: NextRequest,
  ctx: { params: { id: string } }
) {
  const { id } = ctx.params;
  const product = getProductById(decodeURIComponent(id));
  if (!product) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  const { searchParams } = new URL(req.url);
  const countriesRaw = searchParams.get('countries') ?? 'US,UK,AE,CN,IN';
  const codes = countriesRaw
    .split(',')
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  const basePkr = product.price;
  const list: GlobalPrice[] = [];

  for (const code of codes) {
    const meta = COUNTRY_META[code];
    if (!meta) continue;
    const local = Math.max(1, Math.round(basePkr * meta.mult));
    const priceInPKR = convertWithHardcodedRates(local, meta.currency);
    list.push({
      country: meta.name,
      countryCode: code,
      flag: meta.flag,
      store: meta.store,
      price: local,
      currency: meta.currency,
      priceInPKR,
    });
  }

  if (!list.length) {
    return NextResponse.json({ prices: [], cheapestCode: null });
  }

  const cheapest = list.reduce((best, cur) =>
    cur.priceInPKR < best.priceInPKR ? cur : best
  );

  return NextResponse.json({
    prices: list,
    cheapestCode: cheapest.countryCode,
  });
}
