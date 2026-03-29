'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { formatCurrency } from '@/lib/utils';
import { CoinOverviewFallback } from './fallback';
import CandlestickChart from '@/components/CandlestickChart';

interface CoinOverviewData {
  coin: CoinDetailsData | null;
  coinOHLCData: OHLCData[];
}

interface CoinOverviewProps {
  coinId?: string;
}

const CoinOverview = ({ coinId = 'ethereum' }: CoinOverviewProps) => {
  const [data, setData] = useState<CoinOverviewData>({
    coin: null,
    coinOHLCData: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSetLiveInterval = (interval: '1s' | '1m') => {
    console.log('Live interval set to:', interval);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`/api/coin-overview?coinId=${coinId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.error) {
          throw new Error(result.error);
        }

        setData({
          coin: result.coin,
          coinOHLCData: result.coinOHLCData,
        });
      } catch (error) {
        console.error('Error fetching coin overview:', error);
        setError(error instanceof Error ? error.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [coinId]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <CoinOverviewFallback />;
  }

  if (!data.coin) {
    return <CoinOverviewFallback />;
  }

  return (
    <div id="coin-overview">
      <CandlestickChart 
        data={data.coinOHLCData} 
        coinId={coinId}
        liveInterval="1m"
        setLiveInterval={handleSetLiveInterval}
      >
        <div className="header pt-4">
          <div className="flex items-center gap-4">
            <Image src={data.coin.image.large} alt={data.coin.name} width={56} height={56} />
            <div className="info">
              <p className="text-lg font-semibold">
                {data.coin.name} / {data.coin.symbol.toUpperCase()}
              </p>
              <h1 className="text-2xl font-bold">{formatCurrency(data.coin.market_data.current_price.usd)}</h1>
            </div>
          </div>
        </div>
      </CandlestickChart>
    </div>
  );
};

export default CoinOverview;
