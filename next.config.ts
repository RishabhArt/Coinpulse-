import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      // CoinGecko (keep for backward compat)
      { protocol: 'https', hostname: 'assets.coingecko.com' },
      { protocol: 'https', hostname: 'coin-images.coingecko.com' },
      // CoinMarketCap logos
      { protocol: 'https', hostname: 's2.coinmarketcap.com' },
      { protocol: 'https', hostname: 's3.coinmarketcap.com' },
      // Binance (no images but keep for safety)
      { protocol: 'https', hostname: 'bin.bnbstatic.com' },
    ],
  },
};

export default nextConfig;
