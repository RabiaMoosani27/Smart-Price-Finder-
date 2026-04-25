import { NextRequest, NextResponse } from 'next/server';
import type { Alert } from '@/types';
import { getAdminFirestore } from '@/lib/firebase-admin';
import {
  memoryAddAlert,
  memoryDeleteAlert,
  memoryListAlerts,
} from '@/lib/memoryStore';
import { sendPriceAlertCreatedEmail } from '@/lib/emailService';

export async function GET(req: NextRequest) {
  const userId = new URL(req.url).searchParams.get('userId');
  if (!userId) {
    return NextResponse.json({ error: 'userId required' }, { status: 400 });
  }
  const db = getAdminFirestore();
  if (db) {
    const snap = await db
      .collection('alerts')
      .where('userId', '==', userId)
      .get();
    const alerts: Alert[] = snap.docs.map((d) => {
      const data = d.data() as Omit<Alert, 'id'>;
      return { id: d.id, ...data };
    });
    alerts.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json({ alerts });
  }
  return NextResponse.json({ alerts: memoryListAlerts(userId) });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<Alert> & {
    productId?: string;
    productName?: string;
    productImage?: string;
    currentPrice?: number;
    targetPrice?: number;
    email?: string;
    userId?: string;
  };
  const {
    productId,
    productName,
    productImage,
    currentPrice,
    targetPrice,
    email,
    userId,
  } = body;
  if (
    !productId ||
    !productName ||
    productImage === undefined ||
    currentPrice === undefined ||
    targetPrice === undefined ||
    !email ||
    !userId
  ) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 });
  }

  const payload = {
    userId,
    productId,
    productName,
    productImage,
    currentPrice,
    targetPrice,
    email,
    createdAt: new Date().toISOString(),
  };

  const db = getAdminFirestore();
  if (db) {
    const ref = await db.collection('alerts').add(payload);
    const alert: Alert = { id: ref.id, ...payload };
    void sendPriceAlertCreatedEmail({
      to: email,
      productName,
      targetPrice,
      currentPrice,
    });
    return NextResponse.json({ alert });
  }

  const alert = memoryAddAlert(payload);
  void sendPriceAlertCreatedEmail({
    to: email,
    productName,
    targetPrice,
    currentPrice,
  });
  return NextResponse.json({ alert });
}

export async function DELETE(req: NextRequest) {
  const id = new URL(req.url).searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 });
  }
  const db = getAdminFirestore();
  if (db) {
    await db.collection('alerts').doc(id).delete();
    return NextResponse.json({ ok: true });
  }
  const ok = memoryDeleteAlert(id);
  if (!ok) {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
