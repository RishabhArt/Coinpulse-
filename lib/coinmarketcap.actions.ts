'use server';

import qs from 'query-string';
import { CMC_SLUG_TO_SYMBOL } from './cmc-symbols';

const CMC_BASE = process.env.CMC_BASE_URL || 'https://pro-api.coinmarketcap.com';
const CMC_KEY = process.env.CMC_API_KEY;
const BINANCE_BASE = 'https://api.binance.com';

if (!CMC_KEY) throw new Error('CMC_API_KEY is missing from .env');

// ─── CMC Fetcher ─────────────────────────────────────────────────────────────
export async function cmcFetcher<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
  revalidate = 60,
): Promise<T> {
  const url = qs.stringifyUrl(
    { url: `${CMC_BASE}${endpoint}`, query: params },
    { skipNull: true, skipEmptyString: true },
  );

  const res = await fetch(url, {
    headers: {
      'X-CMC_PRO_API_KEY': CMC_KEY as string,
      Accept: 'application/json',
    },
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`CMC API Error ${res.status}: ${res.statusText} — ${url}`);
  }

  const json = await res.json();
  if (json.status?.error_code && json.status.error_code !== 0) {
    throw new Error(`CMC Error ${json.status.error_code}: ${json.status.error_message}`);
  }
  return json;
}

// ─── Binance Fetcher (no auth needed) ────────────────────────────────────────
export async function binanceFetcher<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
  revalidate = 60,
): Promise<T> {
  const url = new URL(endpoint, BINANCE_BASE);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, String(value));
      }
    });
  }

  try {
    const res = await fetch(url.toString(), { 
      next: { revalidate },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      }
    });

    if (!res.ok) {
      throw new Error(`Binance API Error ${res.status}: ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    console.error('Binance API error:', error);
    throw error;
  }
}

// ─── Get Binance trading symbol from CMC slug ─────────────────────────────────
export async function getBinanceSymbol(slug: string): Promise<string> {
  const sym = CMC_SLUG_TO_SYMBOL[slug];
  if (!sym) return 'BTCUSDT'; // fallback
  return `${sym}USDT`;
}

// ─── Convert Binance kline to OHLCData format ─────────────────────────────────
export async function binanceKlineToOHLC(kline: unknown[]): Promise<[number, number, number, number, number]> {
  return [
    kline[0] as number,          // timestamp (ms)
    parseFloat(kline[1] as string), // open
    parseFloat(kline[2] as string), // high
    parseFloat(kline[3] as string), // low
    parseFloat(kline[4] as string), // close
  ];
}
