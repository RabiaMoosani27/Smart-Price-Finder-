import axios from 'axios';
import type { Product } from '@/types';
import { getRelatedMockProducts } from '@/lib/mockData';

export interface ParsedListingMeta {
  title: string;
  image: string;
  priceText: string | null;
  url: string;
}

function extractMeta(html: string, prop: string): string | null {
  const re = new RegExp(
    `<meta[^>]+property=["']${prop}["'][^>]+content=["']([^"']+)["']`,
    'i'
  );
  const m = html.match(re);
  if (m?.[1]) return m[1];
  const re2 = new RegExp(
    `<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${prop}["']`,
    'i'
  );
  const m2 = html.match(re2);
  return m2?.[1] ?? null;
}

function extractNameMeta(html: string): string | null {
  const m =
    html.match(/<title[^>]*>([^<]+)<\/title>/i) ||
    html.match(/<meta[^>]+name=["']title["'][^>]+content=["']([^"']+)["']/i);
  return m?.[1]?.trim() ?? null;
}

function extractPriceLike(html: string): string | null {
  const ogPrice =
    extractMeta(html, 'product:price:amount') ||
    extractMeta(html, 'og:price:amount');
  if (ogPrice) return ogPrice;
  const jsonLd = html.match(
    /"price"\s*:\s*"([0-9.,]+)"/i
  );
  if (jsonLd?.[1]) return jsonLd[1];
  const pkr = html.match(/Rs\.?\s*([0-9][0-9,]*)/i);
  if (pkr?.[1]) return pkr[1].replace(/,/g, '');
  return null;
}

export function parseProductHtml(html: string, pageUrl: string): ParsedListingMeta {
  const title =
    extractMeta(html, 'og:title') ||
    extractNameMeta(html) ||
    'Product Listing';
  const image =
    extractMeta(html, 'og:image') ||
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400';
  const priceText = extractPriceLike(html);
  return { title, image, priceText, url: pageUrl };
}

export async function fetchAndMatchMockFromUrl(url: string): Promise<Product[]> {
  const { data } = await axios.get<string>(url, {
    timeout: 15000,
    maxContentLength: 2_000_000,
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml',
    },
    validateStatus: (s) => s >= 200 && s < 400,
  });
  const meta = parseProductHtml(data, url);
  const tokens = meta.title
    .split(/[\s|,\-–—]+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 2);
  return getRelatedMockProducts(tokens.join(' '), 12);
}

export function isAllowedPublicUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host.startsWith('127.') ||
      host.startsWith('192.168.') ||
      host.endsWith('.local')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
