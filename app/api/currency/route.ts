import axios from 'axios';
import { NextRequest, NextResponse } from 'next/server';
import { convertWithHardcodedRates, getHardcodedRateToPKR } from '@/lib/currencyService';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const from = (searchParams.get('from') ?? 'USD').toUpperCase();
  const to = (searchParams.get('to') ?? 'PKR').toUpperCase();
  const amount = Number(searchParams.get('amount') ?? '1');

  if (!Number.isFinite(amount)) {
    return NextResponse.json({ error: 'invalid amount' }, { status: 400 });
  }

  if (to !== 'PKR') {
    return NextResponse.json(
      { error: 'only to=PKR supported' },
      { status: 400 }
    );
  }

  const key = process.env.EXCHANGE_RATE_API_KEY;
  if (key) {
    try {
      const url = `https://v6.exchangerate-api.com/v6/${key}/pair/${from}/PKR/${amount}`;
      const { data } = await axios.get<{ conversion_result?: number }>(url, {
        timeout: 10000,
      });
      if (typeof data.conversion_result === 'number') {
        return NextResponse.json({
          from,
          to,
          amount,
          result: Math.round(data.conversion_result * 100) / 100,
          source: 'exchangerate-api',
        });
      }
    } catch {
      /* fallback */
    }
  }

  const result = convertWithHardcodedRates(amount, from);
  return NextResponse.json({
    from,
    to,
    amount,
    result,
    rate: getHardcodedRateToPKR(from),
    source: 'fallback',
  });
}
