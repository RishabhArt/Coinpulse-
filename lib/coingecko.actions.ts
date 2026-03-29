'use server';

import { cmcFetcher, binanceFetcher, getBinanceSymbol, binanceKlineToOHLC } from './coinmarketcap.actions';
import {
  mapCMCListingToCoinMarketData,
  mapCMCToCoinDetailsData,
  mapCMCTrendingToTrendingCoins,
  type CMCCoin,
  type CMCCoinInfo,
} from './cmc.mappers';

// ─── CMC slug → numeric ID cache ─────────────────────────────────────────────
let _cmcIdMapCache: Record<string, number> | null = null;

async function getCMCIdMap(): Promise<Record<string, number>> {
  if (_cmcIdMapCache) return _cmcIdMapCache;
  try {
    const data = await cmcFetcher<{ data: Array<{ id: number; slug: string; symbol: string }> }>(
      '/v1/cryptocurrency/map',
      { limit: 5000 },
      3600, // cache 1 hour
    );
    _cmcIdMapCache = {};
    for (const coin of data.data) {
      _cmcIdMapCache[coin.slug] = coin.id;
      _cmcIdMapCache[coin.symbol.toLowerCase()] = coin.id;
    }
    return _cmcIdMapCache;
  } catch (error) {
    console.warn('CMC map endpoint failed, using empty fallback:', error);
    return {};
  }
}

// ─── Main fetcher (keeps same signature as original) ─────────────────────────
// This is a compatibility shim — individual page functions below handle routing.
export async function fetcher<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
  revalidate = 60,
): Promise<T> {
  // Parse the CoinGecko-style endpoint and route to correct CMC/Binance call
  const ep = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  // /coins/markets → listings
  if (ep === '/coins/markets') {
    const page = Number(params?.page || 1);
    const perPage = Number(params?.per_page || 10);
    const start = (page - 1) * perPage + 1;
    const data = await cmcFetcher<{ data: CMCCoin[] }>(
      '/v1/cryptocurrency/listings/latest',
      { start, limit: perPage, convert: 'USD', sort: 'market_cap', sort_dir: 'desc' },
      revalidate,
    );
    return mapCMCListingToCoinMarketData(data.data) as unknown as T;
  }

  // /search/trending
  if (ep === '/search/trending') {
    // CMC free tier doesn't have trending endpoint, use hardcoded data
    const hardcodedTrending: CMCCoin[] = [
      {
        id: 1,
        name: 'Bitcoin',
        symbol: 'BTC',
        slug: 'bitcoin',
        cmc_rank: 1,
        circulating_supply: 19500000,
        total_supply: 21000000,
        max_supply: 21000000,
        date_added: '2013-04-28T00:00:00.000Z',
        last_updated: new Date().toISOString(),
        quote: {
          USD: {
            price: 45000,
            volume_24h: 25000000000,
            volume_change_24h: 500000000,
            percent_change_1h: 0.5,
            percent_change_24h: 2.1,
            percent_change_7d: 3.2,
            percent_change_30d: 5.8,
            market_cap: 880000000000,
            market_cap_dominance: 48.5,
            fully_diluted_market_cap: 945000000000,
            last_updated: new Date().toISOString(),
          },
        },
      },
      {
        id: 1027,
        name: 'Ethereum',
        symbol: 'ETH',
        slug: 'ethereum',
        cmc_rank: 2,
        circulating_supply: 120000000,
        total_supply: 120000000,
        max_supply: 120000000,
        date_added: '2015-08-07T00:00:00.000Z',
        last_updated: new Date().toISOString(),
        quote: {
          USD: {
            price: 2400,
            volume_24h: 12000000000,
            volume_change_24h: 2000000000,
            percent_change_1h: 0.3,
            percent_change_24h: 1.8,
            percent_change_7d: 4.1,
            percent_change_30d: 8.2,
            market_cap: 288000000000,
            market_cap_dominance: 18.2,
            fully_diluted_market_cap: 288000000000,
            last_updated: new Date().toISOString(),
          },
        },
      },
      {
        id: 5426,
        name: 'Solana',
        symbol: 'SOL',
        slug: 'solana',
        cmc_rank: 3,
        circulating_supply: 450000000,
        total_supply: 500000000,
        max_supply: null,
        date_added: '2020-04-09T00:00:00.000Z',
        last_updated: new Date().toISOString(),
        quote: {
          USD: {
            price: 120,
            volume_24h: 2800000000,
            volume_change_24h: 150000000,
            percent_change_1h: 0.8,
            percent_change_24h: 3.5,
            percent_change_7d: 6.2,
            percent_change_30d: 12.1,
            market_cap: 52000000000,
            market_cap_dominance: 6.8,
            fully_diluted_market_cap: 60000000000,
            last_updated: new Date().toISOString(),
          },
        },
      },
    ];
    return mapCMCTrendingToTrendingCoins(hardcodedTrending) as unknown as T;
  }

  // /coins/categories
  if (ep === '/coins/categories') {
    return getCoinCategories() as unknown as T;
  }

  // /coins/{id} (coin detail)
  const coinDetailMatch = ep.match(/^\/coins\/([^/]+)$/);
  if (coinDetailMatch) {
    const slug = coinDetailMatch[1];
    return getCoinDetails(slug) as unknown as T;
  }

  // /coins/{id}/ohlc
  const ohlcMatch = ep.match(/^\/coins\/([^/]+)\/ohlc$/);
  if (ohlcMatch) {
    const slug = ohlcMatch[1];
    const days = params?.days || 1;
    return getCoinOHLC(slug, Number(days)) as unknown as T;
  }

  // /search
  if (ep === '/search') {
    const query = String(params?.query || '');
    return searchCoins(query) as unknown as T;
  }

  throw new Error(`Unmapped endpoint: ${ep}`);
}

// ─── Get coin details by slug ─────────────────────────────────────────────────
export async function getCoinDetails(slug: string): Promise<CoinDetailsData> {
  try {
    const idMap = await getCMCIdMap();
    const id = idMap[slug] || idMap[slug.toLowerCase()];

    const [quoteRes, infoRes] = await Promise.all([
      cmcFetcher<{ data: Record<string, CMCCoin> }>(
        '/v2/cryptocurrency/quotes/latest',
        id ? { id: String(id), convert: 'USD' } : { slug, convert: 'USD' },
      ),
      cmcFetcher<{ data: Record<string, CMCCoinInfo> }>(
        '/v2/cryptocurrency/info',
        id ? { id: String(id) } : { slug },
      ),
    ]);

    const coinData = Object.values(quoteRes.data)[0];
    const infoData = Object.values(infoRes.data)[0];

    return mapCMCToCoinDetailsData(coinData, infoData);
  } catch (err) {
    throw new Error(`getCoinDetails failed for ${slug}: ${err}`);
  }
}

// ─── Get OHLCV data from Binance ──────────────────────────────────────────────
export async function getCoinOHLC(
  slug: string,
  days: number = 1,
): Promise<OHLCData[]> {
  try {
    const symbol = await getBinanceSymbol(slug);

    // Map days to Binance interval
    let interval = '1h';
    let limit = 24;
    if (days <= 1) { interval = '1h'; limit = 24; }
    else if (days <= 7) { interval = '4h'; limit = 42; }
    else if (days <= 30) { interval = '1d'; limit = 30; }
    else if (days <= 90) { interval = '1d'; limit = 90; }
    else if (days <= 180) { interval = '1d'; limit = 180; }
    else if (days <= 365) { interval = '1w'; limit = 52; }
    else { interval = '1M'; limit = 36; }

    const klines = await binanceFetcher<unknown[][]>(
      '/api/v3/klines',
      { symbol, interval, limit },
      60,
    );

    return await Promise.all(klines.map(binanceKlineToOHLC));
  } catch {
    return [];
  }
}

// ─── Get categories (simulated from CMC listings by sector tags) ──────────────
export async function getCoinCategories(): Promise<Category[]> {
  try {
    // CMC free tier categories endpoint
    const data = await cmcFetcher<{ data: Array<{
      id: string; name: string; num_tokens: number;
      avg_price_change: number; market_cap: number;
      market_cap_change: number; volume: number;
      volume_change: number; coins: Array<{ id: number }>;
    }> }>(
      '/v1/cryptocurrency/categories',
      { limit: 10 },
      300,
    );

    return data.data.map((cat) => ({
      id: cat.id,
      name: cat.name,
      market_cap: cat.market_cap,
      market_cap_change_24h: cat.market_cap_change,
      volume_24h: cat.volume,
      top_3_coins: cat.coins?.slice(0, 3).map(
        (c) => `https://s2.coinmarketcap.com/static/img/coins/64x64/${c.id}.png` 
      ) || [],
      updated_at: new Date().toISOString(),
    }));
  } catch {
    // Fallback to hardcoded categories if endpoint unavailable on free tier
    return getHardcodedCategories();
  }
}

function getHardcodedCategories(): Category[] {
  return [
    { id: 'defi', name: 'DeFi', market_cap: 85000000000, market_cap_change_24h: 2.4, volume_24h: 4200000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/7083.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/6719.png'], updated_at: new Date().toISOString() },
    { id: 'layer1', name: 'Layer 1', market_cap: 920000000000, market_cap_change_24h: 1.8, volume_24h: 28000000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/1.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/5426.png'], updated_at: new Date().toISOString() },
    { id: 'layer2', name: 'Layer 2', market_cap: 42000000000, market_cap_change_24h: -0.9, volume_24h: 1800000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/3890.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/11840.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/7278.png'], updated_at: new Date().toISOString() },
    { id: 'meme', name: 'Meme Coins', market_cap: 62000000000, market_cap_change_24h: 5.2, volume_24h: 8400000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/74.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/5994.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/18069.png'], updated_at: new Date().toISOString() },
    { id: 'nft', name: 'NFT & Gaming', market_cap: 18000000000, market_cap_change_24h: -1.4, volume_24h: 620000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/6719.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/7672.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/6210.png'], updated_at: new Date().toISOString() },
    { id: 'stablecoins', name: 'Stablecoins', market_cap: 165000000000, market_cap_change_24h: 0.1, volume_24h: 52000000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/825.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/3408.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/4943.png'], updated_at: new Date().toISOString() },
    { id: 'ai', name: 'AI & Big Data', market_cap: 34000000000, market_cap_change_24h: 3.7, volume_24h: 2100000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/1975.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/5765.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/2946.png'], updated_at: new Date().toISOString() },
    { id: 'exchange', name: 'Exchange Tokens', market_cap: 78000000000, market_cap_change_24h: 0.8, volume_24h: 3800000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/1839.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/3717.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/3077.png'], updated_at: new Date().toISOString() },
    { id: 'privacy', name: 'Privacy Coins', market_cap: 4800000000, market_cap_change_24h: -2.1, volume_24h: 180000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/328.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/2.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/1104.png'], updated_at: new Date().toISOString() },
    { id: 'storage', name: 'Storage & Data', market_cap: 7200000000, market_cap_change_24h: 1.2, volume_24h: 290000000, top_3_coins: ['https://s2.coinmarketcap.com/static/img/coins/64x64/2280.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/1455.png', 'https://s2.coinmarketcap.com/static/img/coins/64x64/7653.png'], updated_at: new Date().toISOString() },
  ];
}

// ─── Search coins ─────────────────────────────────────────────────────────────
export async function searchCoins(query: string): Promise<{
  coins: Array<{ id: string; name: string; symbol: string; thumb: string; market_cap_rank: number; data?: { price: number; price_change_percentage_24h?: { usd: number } } }>;
}> {
  if (!query?.trim()) return { coins: [] };
  try {
    const data = await cmcFetcher<{ data: CMCCoin[] }>(
      '/v1/cryptocurrency/listings/latest',
      { limit: 200, convert: 'USD', sort: 'market_cap' },
      120,
    );
    const lq = query.toLowerCase();
    const matches = data.data.filter(
      (c) =>
        c.name.toLowerCase().includes(lq) ||
        c.symbol.toLowerCase().includes(lq) ||
        c.slug.toLowerCase().includes(lq),
    ).slice(0, 8);

    return {
      coins: matches.map((c) => ({
        id: c.slug,
        name: c.name,
        symbol: c.symbol,
        thumb: `https://s2.coinmarketcap.com/static/img/coins/64x64/${c.id}.png`,
        market_cap_rank: c.cmc_rank,
        data: {
          price: c.quote.USD.price,
          price_change_percentage_24h: { usd: c.quote.USD.percent_change_24h },
        },
      })),
    };
  } catch {
    return { coins: [] };
  }
}

// ─── getPools — returns empty since we use Binance WS, not CoinGecko pools ───
export async function getPools(): Promise<PoolData> {
  return { id: '', address: '', name: '', network: '' };
}
