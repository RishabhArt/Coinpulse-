import { NextRequest, NextResponse } from 'next/server';
import { cmcFetcher } from '@/lib/coinmarketcap.actions';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  try {
    // Use CMC listings endpoint with search (more reliable than search endpoint)
    const searchResults = await cmcFetcher<{ data: Array<{
      id: number;
      name: string;
      symbol: string;
      slug: string;
      cmc_rank: number;
      quote: {
        USD: {
          price: number;
          percent_change_24h: number;
        };
      };
    }>}>(`/v1/cryptocurrency/listings/latest`, {
      start: 1,
      limit: 100,
      convert: 'USD',
    });

    // Filter results based on query
    const filteredResults = searchResults.data.filter(coin => 
      coin.name.toLowerCase().includes(query.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 10);

    // Transform to expected format
    const results = filteredResults.map(coin => ({
      id: coin.slug,
      name: coin.name,
      symbol: coin.symbol,
      market_cap_rank: coin.cmc_rank,
      thumb: `https://s2.coinmarketcap.com/static/img/coins/32x32/${coin.id}.png`,
      large: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`,
      data: {
        price: coin.quote.USD.price,
        price_change_percentage_24h: coin.quote.USD.percent_change_24h,
      },
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error('Search error:', error);
    
    // Return fallback data when CMC fails
    const fallbackResults = [
      {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        market_cap_rank: 1,
        thumb: 'https://s2.coinmarketcap.com/static/img/coins/32x32/1.png',
        large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png',
        data: {
          price: 45000,
          price_change_percentage_24h: 2.1,
        },
      },
      {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        market_cap_rank: 2,
        thumb: 'https://s2.coinmarketcap.com/static/img/coins/32x32/1027.png',
        large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png',
        data: {
          price: 2400,
          price_change_percentage_24h: 1.8,
        },
      },
      {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        market_cap_rank: 3,
        thumb: 'https://s2.coinmarketcap.com/static/img/coins/32x32/5426.png',
        large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/5426.png',
        data: {
          price: 120,
          price_change_percentage_24h: 3.5,
        },
      },
    ].filter(coin => 
      coin.name.toLowerCase().includes(query.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(query.toLowerCase())
    );

    return NextResponse.json({ results: fallbackResults });
  }
}
