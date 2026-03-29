// lib/cmc.mappers.ts
// Converts CoinMarketCap API response shapes to the CoinGecko-compatible
// shapes that CoinPulse UI components already know how to render.

import { CMC_SLUG_TO_SYMBOL } from './cmc-symbols';

export interface CMCQuote {
  price: number;
  volume_24h: number;
  volume_change_24h: number;
  percent_change_1h: number;
  percent_change_24h: number;
  percent_change_7d: number;
  percent_change_30d: number;
  market_cap: number;
  market_cap_dominance: number;
  fully_diluted_market_cap: number;
  last_updated: string;
}

export interface CMCCoin {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  cmc_rank: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number | null;
  date_added: string;
  last_updated: string;
  quote: { USD: CMCQuote };
}

export interface CMCCoinInfo {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  logo: string;
  description: string;
  urls: {
    website: string[];
    technical_doc: string[];
    twitter: string[];
    reddit: string[];
    message_board: string[];
    chat: string[];
    explorer: string[];
    source_code: string[];
  };
  date_added: string;
  tags: string[];
  category: string;
}

// Map CMC listings/latest response → CoinMarketData[] (for the /coins page table)
export function mapCMCListingToCoinMarketData(coins: CMCCoin[]): CoinMarketData[] {
  return coins.map((coin) => ({
    id: coin.slug,
    symbol: coin.symbol.toLowerCase(),
    name: coin.name,
    image: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`,
    current_price: coin.quote.USD.price,
    market_cap: coin.quote.USD.market_cap,
    market_cap_rank: coin.cmc_rank,
    fully_diluted_valuation: coin.quote.USD.fully_diluted_market_cap,
    total_volume: coin.quote.USD.volume_24h,
    high_24h: coin.quote.USD.price * 1.02, // estimate
    low_24h: coin.quote.USD.price * 0.98, // estimate
    price_change_24h: (coin.quote.USD.price * coin.quote.USD.percent_change_24h) / 100,
    price_change_percentage_24h: coin.quote.USD.percent_change_24h,
    market_cap_change_24h: 0, // not available in CMC
    market_cap_change_percentage_24h: 0, // not available in CMC
    circulating_supply: coin.circulating_supply,
    total_supply: coin.total_supply,
    max_supply: coin.max_supply || 0,
    ath: 0, // not available in basic CMC data
    ath_change_percentage: 0,
    ath_date: '',
    atl: 0, // not available in basic CMC data
    atl_change_percentage: 0,
    atl_date: '',
    last_updated: coin.last_updated,
  }));
}

// Map CMC quotes/latest + info → CoinDetailsData (for coin detail page)
export function mapCMCToCoinDetailsData(
  coin: CMCCoin,
  info: CMCCoinInfo,
): CoinDetailsData {
  const q = coin.quote.USD;
  const logoUrl = info.logo || `https://s2.coinmarketcap.com/static/img/coins/128x128/${coin.id}.png`;

  return {
    id: coin.slug,
    symbol: coin.symbol.toLowerCase(),
    name: coin.name,
    asset_platform_id: null,
    detail_platforms: {},
    image: {
      small: `https://s2.coinmarketcap.com/static/img/coins/32x32/${coin.id}.png`,
      large: logoUrl,
    },
    market_cap_rank: coin.cmc_rank,
    links: {
      homepage: info.urls?.website || [],
      blockchain_site: info.urls?.explorer || [],
      subreddit_url: info.urls?.reddit?.[0] || '',
    },
    market_data: {
      current_price: { usd: q.price },
      current_price_full: { usd: q.price },
      market_cap: { usd: q.market_cap },
      total_volume: { usd: q.volume_24h },
      price_change_24h_in_currency: { usd: (q.price * q.percent_change_24h) / 100 },
      price_change_percentage_24h_in_currency: { usd: q.percent_change_24h },
      price_change_percentage_30d_in_currency: { usd: q.percent_change_30d },
    },
    description: { en: info.description || '' },
    tickers: [], // CMC doesn't provide ticker data in free tier
  };
}

// Map CMC trending response → TrendingCoin[] shape
export function mapCMCTrendingToTrendingCoins(
  trending: CMCCoin[],
): { coins: TrendingCoin[] } {
  return {
    coins: trending.slice(0, 6).map((coin) => ({
      item: {
        id: coin.slug,
        coin_id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        market_cap_rank: coin.cmc_rank,
        thumb: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`,
        small: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`,
        large: `https://s2.coinmarketcap.com/static/img/coins/128x128/${coin.id}.png`,
        slug: coin.slug,
        score: coin.cmc_rank,
        data: {
          price: coin.quote.USD.price,
          price_change_percentage_24h: {
            usd: coin.quote.USD.percent_change_24h,
          },
          market_cap: `$${(coin.quote.USD.market_cap / 1e9).toFixed(2)}B`,
          total_volume: `$${(coin.quote.USD.volume_24h / 1e9).toFixed(2)}B`,
        },
      },
    })),
  };
}
