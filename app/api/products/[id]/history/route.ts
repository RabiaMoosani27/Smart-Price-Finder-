import { NextRequest, NextResponse } from 'next/server';
import { getPriceHistoryForProduct } from '@/lib/mockData';

export async function GET(
  _req: NextRequest,
  ctx: { params: { id: string } }
) {
  const { id } = ctx.params;
  const history = getPriceHistoryForProduct(decodeURIComponent(id));
  return NextResponse.json({ history });
}
