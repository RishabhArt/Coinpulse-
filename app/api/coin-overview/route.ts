import { NextRequest, NextResponse } from 'next/server';
import { binanceFetcher } from '@/lib/coinmarketcap.actions';
import { binanceKlineToOHLC } from '@/lib/coinmarketcap.actions';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const coinId = searchParams.get('coinId') || 'ethereum';

  try {
    // Map coin ID to proper data
    const coinDataMap: Record<string, any> = {
      'ethereum': {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        image: {
          large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1027.png',
          small: 'https://s2.coinmarketcap.com/static/img/coins/32x32/1027.png',
        },
        market_data: {
          current_price: { usd: 2400 },
          market_cap: { usd: 280000000000 },
          total_volume: { usd: 15000000000 },
          price_change_percentage_24h_in_currency: { usd: 1.8 },
        },
        market_cap_rank: 2,
      },
      'bitcoin': {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        image: {
          large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/1.png',
          small: 'https://s2.coinmarketcap.com/static/img/coins/32x32/1.png',
        },
        market_data: {
          current_price: { usd: 45000 },
          market_cap: { usd: 850000000000 },
          total_volume: { usd: 25000000000 },
          price_change_percentage_24h_in_currency: { usd: 2.1 },
        },
        market_cap_rank: 1,
      },
      'solana': {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        image: {
          large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/5426.png',
          small: 'https://s2.coinmarketcap.com/static/img/coins/32x32/5426.png',
        },
        market_data: {
          current_price: { usd: 120 },
          market_cap: { usd: 50000000000 },
          total_volume: { usd: 2000000000 },
          price_change_percentage_24h_in_currency: { usd: 3.5 },
        },
        market_cap_rank: 3,
      },
      'cardano': {
        id: 'cardano',
        name: 'Cardano',
        symbol: 'ADA',
        image: {
          large: 'https://s2.coinmarketcap.com/static/img/coins/64x64/2010.png',
          small: 'https://s2.coinmarketcap.com/static/img/coins/32x32/2010.png',
        },
        market_data: {
          current_price: { usd: 0.45 },
          market_cap: { usd: 15000000000 },
          total_volume: { usd: 500000000 },
          price_change_percentage_24h_in_currency: { usd: -1.2 },
        },
        market_cap_rank: 4,
      },
    };

    const selectedCoin = coinDataMap[coinId] || coinDataMap['ethereum'];

    // Map coin ID to Binance symbol for OHLC data
    const symbolMap: Record<string, string> = {
      'ethereum': 'ETHUSDT',
      'bitcoin': 'BTCUSDT',
      'solana': 'SOLUSDT',
      'cardano': 'ADAUSDT',
    };

    const binanceSymbol = symbolMap[coinId] || 'ETHUSDT';

    // Get OHLC data from Binance
    const binanceOHLC = await binanceFetcher<unknown[][]>(
      '/api/v3/klines',
      { symbol: binanceSymbol, interval: '1h', limit: 24 },
      60
    );

    // Map Binance OHLC data
    const coinOHLCData = await Promise.all(
      binanceOHLC.map(kline => binanceKlineToOHLC(kline))
    );

    return NextResponse.json({
      coin: selectedCoin,
      coinOHLCData,
    });
  } catch (error) {
    console.error('Error fetching coin overview:', error);
    
    // Return fallback data
    const fallbackCoin = {
      id: coinId,
      name: coinId.charAt(0).toUpperCase() + coinId.slice(1),
      symbol: coinId.toUpperCase(),
      image: {
        large: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coinId === 'bitcoin' ? '1' : coinId === 'ethereum' ? '1027' : '5426'}.png`,
        small: `https://s2.coinmarketcap.com/static/img/coins/32x32/${coinId === 'bitcoin' ? '1' : coinId === 'ethereum' ? '1027' : '5426'}.png`,
      },
      market_data: {
        current_price: { usd: coinId === 'bitcoin' ? 45000 : coinId === 'ethereum' ? 2400 : coinId === 'solana' ? 120 : 0.45 },
        market_cap: { usd: coinId === 'bitcoin' ? 850000000000 : coinId === 'ethereum' ? 280000000000 : coinId === 'solana' ? 50000000000 : 15000000000 },
        total_volume: { usd: coinId === 'bitcoin' ? 25000000000 : coinId === 'ethereum' ? 15000000000 : coinId === 'solana' ? 2000000000 : 500000000 },
        price_change_percentage_24h_in_currency: { usd: coinId === 'bitcoin' ? 2.1 : coinId === 'ethereum' ? 1.8 : coinId === 'solana' ? 3.5 : -1.2 },
      },
      market_cap_rank: coinId === 'bitcoin' ? 1 : coinId === 'ethereum' ? 2 : coinId === 'solana' ? 3 : 4,
    };

    // Generate fallback OHLC data
    const fallbackOHLCData = [];
    const now = Date.now();
    const basePrice = coinId === 'bitcoin' ? 45000 : coinId === 'ethereum' ? 2400 : coinId === 'solana' ? 120 : 0.45;
    
    for (let i = 0; i < 24; i++) {
      const timestamp = now - (24 - i) * 3600000;
      const price = basePrice * (1 + (Math.random() - 0.5) * 0.02);
      const high = price * (1 + Math.random() * 0.01);
      const low = price * (1 - Math.random() * 0.01);
      const open = price * (1 + (Math.random() - 0.5) * 0.005);
      const close = price;
      
      fallbackOHLCData.push([timestamp, open, high, low, close] as OHLCData);
    }

    return NextResponse.json({
      coin: fallbackCoin,
      coinOHLCData: fallbackOHLCData,
    });
  }
}
