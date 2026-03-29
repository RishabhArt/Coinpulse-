'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { CMC_SLUG_TO_SYMBOL } from '@/lib/cmc-symbols';

const BINANCE_WS_BASE = 'wss://stream.binance.com:9443/ws';

function getSymbol(coinId: string): string {
  const sym = CMC_SLUG_TO_SYMBOL[coinId] || CMC_SLUG_TO_SYMBOL[coinId?.toLowerCase()];
  return sym ? `${sym.toLowerCase()}usdt` : 'btcusdt';
}

export const useCoinGeckoWebSocket = ({
  coinId,
  poolId,
  liveInterval = '1s',
}: UseCoinGeckoWebSocketProps): UseCoinGeckoWebSocketReturn => {
  const symbol = getSymbol(coinId);
  const wsRef = useRef<WebSocket | null>(null);

  const [price, setPrice] = useState<ExtendedPriceData | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [ohlcv, setOhlcv] = useState<OHLCData | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.close();
    }

    // Binance combined stream: ticker + trade
    const streams = `${symbol}@miniTicker/${symbol}@trade`;
    const ws = new WebSocket(`${BINANCE_WS_BASE}/${streams}`);
    wsRef.current = ws;

    ws.onopen = () => setIsConnected(true);
    ws.onclose = () => setIsConnected(false);
    ws.onerror = () => setIsConnected(false);

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);

        // Binance miniTicker stream (24h stats + current price)
        if (msg.e === '24hrMiniTicker') {
          setPrice({
            usd: parseFloat(msg.c),       // current price
            coin: coinId,
            price: parseFloat(msg.c),
            change24h: ((parseFloat(msg.c) - parseFloat(msg.o)) / parseFloat(msg.o)) * 100,
            marketCap: 0,                  // not in miniTicker
            volume24h: parseFloat(msg.v) * parseFloat(msg.c),
            timestamp: msg.E,
          });
        }

        // Binance trade stream (individual trades)
        if (msg.e === 'trade') {
          const newTrade: Trade = {
            price: parseFloat(msg.p),
            amount: parseFloat(msg.q),
            value: parseFloat(msg.p) * parseFloat(msg.q),
            type: msg.m ? 's' : 'b',       // m=true means sell (maker), false=buy
            timestamp: msg.T,
          };
          setTrades((prev) => [newTrade, ...prev].slice(0, 7));

          // Build live OHLCV candle from trades (1-minute buckets)
          const now = Date.now();
          const bucketTs = Math.floor(now / 60000) * 60000;
          setOhlcv((prev) => {
            const p = parseFloat(msg.p);
            if (!prev || prev[0] !== bucketTs) {
              return [bucketTs, p, p, p, p];
            }
            return [
              bucketTs,
              prev[1],                     // open stays same
              Math.max(prev[2], p),         // high
              Math.min(prev[3], p),         // low
              p,                            // close = latest
            ];
          });
        }
      } catch {
        // ignore parse errors
      }
    };
  }, [symbol, coinId]);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, [connect]);

  return { price, trades, ohlcv, isConnected };
};
