import { NextRequest, NextResponse } from 'next/server';
import type { Product, WishlistItem } from '@/types';
import { getAdminFirestore } from '@/lib/firebase-admin';
import {
  memoryAddWishlist,
  memoryDeleteWishlist,
  memoryListWishlist,
} from '@/lib/memoryStore';

export async function GET(req: NextRequest) {
  const userId = new URL(req.url).searchParams.get('userId');
  if (!userId) {
    return NextResponse.json({ error: 'userId required' }, { status: 400 });
  }
  const db = getAdminFirestore();
  if (db) {
    const snap = await db
      .collection('wishlist')
      .where('userId', '==', userId)
      .get();
    const items: WishlistItem[] = snap.docs.map((d) => {
      const data = d.data() as Omit<WishlistItem, 'id'>;
      return { id: d.id, ...data };
    });
    items.sort(
      (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime()
    );
    return NextResponse.json({ items });
  }
  return NextResponse.json({ items: memoryListWishlist(userId) });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    userId?: string;
    product?: Product;
  };
  if (!body.userId || !body.product) {
    return NextResponse.json({ error: 'userId and product required' }, { status: 400 });
  }
  const entry = {
    userId: body.userId,
    product: body.product,
    addedAt: new Date().toISOString(),
  };
  const db = getAdminFirestore();
  if (db) {
    const ref = await db.collection('wishlist').add(entry);
    const item: WishlistItem = { id: ref.id, ...entry };
    return NextResponse.json({ item });
  }
  const item = memoryAddWishlist(entry);
  return NextResponse.json({ item });
}

export async function DELETE(req: NextRequest) {
  const id = new URL(req.url).searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 });
  }
  const db = getAdminFirestore();
  if (db) {
    await db.collection('wishlist').doc(id).delete();
    return NextResponse.json({ ok: true });
  }
  const ok = memoryDeleteWishlist(id);
  if (!ok) {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
