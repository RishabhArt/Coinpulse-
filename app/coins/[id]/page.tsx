import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import LiveDataWrapper from '@/components/LiveDataWrapper';
import Converter from '@/components/Converter';

const Page = async ({ params }: NextPageProps) => {
  const { id } = await params;

  // Fetch coin-specific data from our API routes
  const [coinData, coinOHLCData] = await Promise.all([
    fetch(`/api/coin-details?id=${id}`).then(res => {
      if (!res.ok) throw new Error('Failed to fetch coin data');
      return res.json();
    }).catch(() => ({
      // Fallback data for common coins
      name: id.charAt(0).toUpperCase() + id.slice(1),
      symbol: id.toUpperCase(),
      image: {
        large: `https://s2.coinmarketcap.com/static/img/coins/64x64/${id === 'bitcoin' ? '1' : id === 'ethereum' ? '1027' : '5426'}.png`,
        small: `https://s2.coinmarketcap.com/static/img/coins/32x32/${id === 'bitcoin' ? '1' : id === 'ethereum' ? '1027' : '5426'}.png`,
      },
      market_data: {
        current_price: { usd: id === 'bitcoin' ? 45000 : id === 'ethereum' ? 2400 : 120 },
        market_cap: { usd: id === 'bitcoin' ? 850000000000 : id === 'ethereum' ? 280000000000 : 50000000000 },
        total_volume: { usd: id === 'bitcoin' ? 25000000000 : id === 'ethereum' ? 15000000000 : 2000000000 },
      },
      market_cap_rank: id === 'bitcoin' ? 1 : id === 'ethereum' ? 2 : 3,
      links: {
        homepage: ['https://example.com'],
        blockchain_site: ['https://example.com'],
        subreddit_url: 'https://reddit.com/r/example',
      },
    })),
    
    fetch(`/api/ohlc?coinId=${id}&days=1&interval=hourly`).then(res => {
      if (!res.ok) throw new Error('Failed to fetch OHLC data');
      return res.json();
    }).catch(() => [])
  ]);

  const pool = { id: '', address: '', name: '', network: '' };

  const coinDetails = [
    {
      label: 'Market Cap',
      value: formatCurrency(coinData.market_data.market_cap.usd),
    },
    {
      label: 'Market Cap Rank',
      value: `# ${coinData.market_cap_rank}`,
    },
    {
      label: 'Total Volume',
      value: formatCurrency(coinData.market_data.total_volume.usd),
    },
    {
      label: 'Website',
      value: '-',
      link: coinData.links.homepage[0],
      linkText: 'Homepage',
    },
    {
      label: 'Explorer',
      value: '-',
      link: coinData.links.blockchain_site[0],
      linkText: 'Explorer',
    },
    {
      label: 'Community',
      value: '-',
      link: coinData.links.subreddit_url,
      linkText: 'Community',
    },
  ];

  return (
    <main id="coin-details-page">
      <section className="primary">
        <LiveDataWrapper coinId={id} poolId={pool.id} coin={coinData} coinOHLCData={coinOHLCData}>
          <h4>Exchange Listings</h4>
        </LiveDataWrapper>
      </section>

      <section className="secondary">
        <Converter
          symbol={coinData.symbol}
          icon={coinData.image.small}
          priceList={{ usd: coinData.market_data.current_price?.usd ?? 0 }}
        />

        <div className="details">
          <h4>Coin Details</h4>

          <ul className="details-grid">
            {coinDetails.map(({ label, value, link, linkText }, index) => (
              <li key={index}>
                <p className={label}>{label}</p>

                {link ? (
                  <div className="link">
                    <Link href={link} target="_blank">
                      {linkText || label}
                    </Link>
                    <ArrowUpRight size={16} />
                  </div>
                ) : (
                  <p className="text-base font-medium">{value}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};
export default Page;
