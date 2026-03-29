/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['lucide-react']
  },
  images: {
    domains: ['coinmarketcap.com', 's2.coinmarketcap.com'],
    unoptimized: true
  },
  env: {
    CMC_API_KEY: process.env.CMC_API_KEY,
    CMC_BASE_URL: process.env.CMC_BASE_URL,
    BINANCE_BASE_URL: process.env.BINANCE_BASE_URL,
    BINANCE_WS_BASE: process.env.BINANCE_WS_BASE
  }
}

module.exports = nextConfig