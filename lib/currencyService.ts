import axios from 'axios';

const FALLBACK_TO_PKR: Record<string, number> = {
  USD: 280,
  GBP: 355,
  EUR: 305,
  AED: 76,
  CNY: 39,
  INR: 3.4,
  AUD: 185,
  CAD: 210,
  SAR: 75,
  TRY: 9,
  PKR: 1,
};

export async function convertToPKR(
  amount: number,
  fromCurrency: string
): Promise<number> {
  const from = fromCurrency.toUpperCase();
  if (from === 'PKR') return Math.round(amount);
  const key = process.env.EXCHANGE_RATE_API_KEY;
  if (key) {
    try {
      const url = `https://v6.exchangerate-api.com/v6/${key}/pair/${from}/PKR/${amount}`;
      const { data } = await axios.get<{ conversion_result?: number }>(url, {
        timeout: 8000,
      });
      if (typeof data.conversion_result === 'number') {
        return Math.round(data.conversion_result);
      }
    } catch {
      /* fallback */
    }
  }
  const rate = FALLBACK_TO_PKR[from] ?? FALLBACK_TO_PKR.USD;
  return Math.round(amount * rate);
}

export function convertWithHardcodedRates(
  amount: number,
  fromCurrency: string
): number {
  const from = fromCurrency.toUpperCase();
  const rate = FALLBACK_TO_PKR[from] ?? FALLBACK_TO_PKR.USD;
  return Math.round(amount * rate);
}

export function getHardcodedRateToPKR(currency: string): number {
  const c = currency.toUpperCase();
  return FALLBACK_TO_PKR[c] ?? FALLBACK_TO_PKR.USD;
}
