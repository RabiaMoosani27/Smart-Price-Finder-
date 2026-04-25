import { NextRequest, NextResponse } from 'next/server';
import { getProductById } from '@/lib/mockData';

export async function GET(
  _req: NextRequest,
  ctx: { params: { id: string } }
) {
  const { id } = ctx.params;
  const product = getProductById(decodeURIComponent(id));
  if (!product) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json({ product });
}
