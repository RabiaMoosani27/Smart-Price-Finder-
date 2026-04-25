import { NextRequest, NextResponse } from 'next/server';
import { analyzeImageBase64 } from '@/lib/googleVisionService';
import {
  getRandomMockProducts,
  getRelatedMockProducts,
  searchMockProducts,
} from '@/lib/mockData';

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get('image');
    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { error: 'image file required (field: image)' },
        { status: 400 }
      );
    }
    const buf = Buffer.from(await file.arrayBuffer());
    const base64 = buf.toString('base64');
    const mime = file.type || 'image/jpeg';
    const labels = await analyzeImageBase64(base64, mime);
    let products =
      labels.length > 0
        ? searchMockProducts(labels.slice(0, 3).join(' '))
        : [];
    if (!products.length && labels.length) {
      products = getRelatedMockProducts(labels.join(' '), 12);
    }
    if (!products.length) {
      products = getRandomMockProducts(10);
    }
    return NextResponse.json({ products, labels });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Image search failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
