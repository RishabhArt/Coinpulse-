# 🚀 CoinPulse - Advanced Cryptocurrency Analytics Dashboard

<div align="center">
  <br />
    <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
      <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    </a>
    <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
      <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    </a>
    <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
      <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    </a>
    <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
      <img src="https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white" alt="shadcn/ui" />
    </a>
    <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
      <img src="https://img.shields.io/badge/CoinMarketCap%20API-F7931A?style=for-the-badge&logo=coinmarketcap&logoColor=white" alt="CoinMarketCap API" />
    </a>
    <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
      <img src="https://img.shields.io/badge/Binance%20API-F3BA2F?style=for-the-badge&logo=binance&logoColor=white" alt="Binance API" />
    </a>
  <br />
  <br />
  <h3>CoinPulse — Professional Cryptocurrency Trading & Analytics Platform</h3>
  <p>📊 Real-time market data • 🤖 AI Trading Coach • 📈 Advanced charts • 💼 Portfolio tracking</p>
  <br />
  <a href="#demo">
    <img src="https://img.shields.io/badge/Live%20Demo-FF6B6B?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="#installation">
    <img src="https://img.shields.io/badge/Installation-4CAF50?style=for-the-badge&logo=github&logoColor=white" alt="Installation" />
  </a>
</div>

## 📋 Table of Contents

1. [✨ Introduction](#introduction)
2. [🚀 Features](#features)
3. [🏗️ Architecture](#architecture)
4. [⚙️ Tech Stack](#tech-stack)
5. [🚀 Quick Start](#quick-start)
6. [📁 Project Structure](#project-structure)
7. [🤖 AI Coach Feature](#ai-coach-feature)
8. [🔗 API Integration](#api-integration)
9. [🎨 UI/UX Design](#uiux-design)
10. [📊 Data Sources](#data-sources)
11. [🔧 Development](#development)
12. [📚 Documentation](#documentation)
13. [🚀 Deployment](#deployment)
14. [🤝 Contributing](#contributing)
15. [📄 License](#license)

---

## ✨ Introduction

**CoinPulse** is a professional-grade cryptocurrency analytics dashboard that combines real-time market data, advanced charting capabilities, and an innovative AI Trading Coach. Built with modern web technologies, it provides traders and investors with comprehensive tools for market analysis, portfolio tracking, and educational resources.

### 🎯 Key Objectives

- **Real-time Market Intelligence**: Live price tracking and market analysis
- **Professional Charting**: Interactive candlestick charts with technical indicators
- **AI-Powered Education**: Comprehensive trading coach with personalized learning
- **Portfolio Management**: Track and analyze cryptocurrency holdings
- **Developer-Friendly**: Clean, modular codebase for easy customization

---

## 🚀 Features

### 📊 Core Analytics Features

- **🏠 Real-Time Dashboard**
  - Total market cap and 24h volume tracking
  - BTC & ETH dominance monitoring
  - Trending tokens with live updates
  - Market sentiment indicators

- **📈 Advanced Charting**
  - Interactive candlestick charts (TradingView)
  - Multiple timeframe support (1m, 5m, 1h, 1d, etc.)
  - Technical indicators (RSI, MACD, Bollinger Bands)
  - OHLC data visualization
  - Responsive design for all devices

- **🔍 Comprehensive Token Discovery**
  - Searchable token database
  - Sortable by market cap, price, volume
  - Detailed token pages with converter
  - Real-time price updates via WebSocket

- **💰 Smart Currency Converter**
  - Multi-currency support (50+ fiat & crypto)
  - Real-time exchange rates
  - Historical conversion tracking
  - Mobile-optimized interface

### 🤖 AI Coach Features

- **🧠 Intelligent Q&A System**
  - 10 comprehensive knowledge categories
  - Real-time chat interface with typing indicators
  - Contextual responses based on user queries
  - Free educational resource recommendations

- **📚 Structured Learning Paths**
  - 4 progressive learning tracks (Beginner → Advanced)
  - Step-by-step curriculum
  - Interactive progress tracking
  - Achievement system with 6 unlockable badges

- **📖 Educational Resources**
  - 12+ verified free learning resources
  - Multiple formats: Videos, Articles, Tools, Books
  - Filter by difficulty and topic
  - Real working links to reputable sources

- **📊 Progress Tracking System**
  - Starts at 0% for new users
  - +8.33% per completed activity
  - LocalStorage persistence across sessions
  - Multi-tab synchronization
  - Visual progress bars and achievement badges

### 🔧 Technical Features

- **⚡ High-Performance Architecture**
  - WebSocket integration for real-time data
  - Optimized API calls with caching
  - Responsive design with Tailwind CSS
  - TypeScript for type safety

- **🔍 Advanced Search**
  - Global token search by name/symbol
  - Auto-suggestions with debouncing
  - Search history and favorites
  - Filter by market cap, volume, price

- **📱 Mobile Responsive**
  - Progressive Web App (PWA) ready
  - Touch-optimized interfaces
  - Adaptive layouts for all screen sizes
  - Fast loading with optimized bundles

---

## 🏗️ Architecture

### 📁 High-Level Structure

```
coinpulse/
├── app/                          # Next.js App Router
│   ├── ai-coach/               # AI Coach page
│   ├── api/                     # API routes
│   │   ├── coin-overview/        # Coin overview data
│   │   ├── coin-details/          # Detailed coin info
│   │   ├── ohlc/                # OHLC chart data
│   │   └── search/               # Token search
│   ├── coins/[id]/              # Dynamic coin pages
│   ├── globals.css               # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                # Homepage
├── components/                   # React components
│   ├── ai-coach/              # AI Coach components
│   │   ├── AIChatInterface.tsx
│   │   ├── TradingGuides.tsx
│   │   ├── LearningResources.tsx
│   │   └── ProgressTracker.tsx
│   ├── home/                  # Homepage components
│   └── shared/                # Reusable components
├── lib/                       # Utility libraries
│   ├── progress-manager.ts      # Progress tracking system
│   ├── coinmarketcap.actions.ts # CMC API integration
│   └── cmc-symbols.ts        # Symbol mappings
├── hooks/                     # Custom React hooks
│   └── useCoinGeckoWebSocket.ts
├── constants.ts                # App constants
├── type.d.ts                 # TypeScript definitions
└── public/                    # Static assets
```

### 🔄 Data Flow Architecture

```mermaid
graph TD
    A[User Interface] --> B[React Components]
    B --> C[API Routes]
    C --> D[External APIs]
    D --> E[CoinMarketCap API]
    D --> F[Binance WebSocket]
    C --> G[Progress Manager]
    G --> H[LocalStorage]
    B --> I[State Management]
    I --> J[Real-time Updates]
    F --> J
```

---

## ⚙️ Tech Stack

### 🎯 Core Technologies

- **[Next.js 16+](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Component library
- **[Lucide React](https://lucide.dev/)** - Icon library

### 📊 Data & APIs

- **[CoinMarketCap API](https://coinmarketcap.com/api/)** - Market data & analytics
- **[Binance API](https://binance-docs.github.io/apidocs/)** - Real-time WebSocket data
- **[WebSocket](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)** - Live price streams

### 🎨 Frontend

- **[TradingView Lightweight Charts](https://www.tradingview.com/lightweight-charts/)** - Professional charting
- **[React Query](https://tanstack.com/query)** - Data fetching & caching
- **[Framer Motion](https://www.framer.com/motion)** - Smooth animations

### 🔧 Development Tools

- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Husky](https://typicode.github.io/husky/)** - Git hooks
- **[Lint-staged](https://github.com/okonet/lint-staged)** - Pre-commit checks

---

## 🚀 Quick Start

### 📋 Prerequisites

Ensure you have the following installed:

- **[Node.js](https://nodejs.org/)** v18.0 or higher
- **[npm](https://www.npmjs.com/)** or [yarn](https://yarnpkg.com/)
- **[Git](https://git-scm.com/)** for version control

### 🔑 API Keys Setup

1. **CoinMarketCap API**
   - Sign up at [CoinMarketCap](https://coinmarketcap.com/api/)
   - Get your free API key
   - Add to `.env` file

2. **Binance API** (Optional for WebSocket data)
   - Create account at [Binance](https://www.binance.com/)
   - Generate API keys if needed

### 📦 Installation

```bash
# Clone the repository
git clone https://github.com/adrianhajdin/coinpulse.git
cd coinpulse

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Add your API keys to .env
# CMC_API_KEY=your_coinmarketcap_api_key
```

### 🏃‍♂️ Running the Application

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📁 Project Structure

### 📂 App Directory (Next.js App Router)

```
app/
├── ai-coach/
│   └── page.tsx              # AI Coach main page
├── api/
│   ├── coin-overview/
│   │   └── route.ts          # Coin overview data API
│   ├── coin-details/
│   │   └── route.ts          # Detailed coin information
│   ├── ohlc/
│   │   └── route.ts          # OHLC chart data
│   └── search/
│       └── route.ts          # Token search API
├── coins/
│   └── [id]/
│       └── page.tsx          # Dynamic coin detail pages
├── globals.css                # Global styles
├── layout.tsx                # Root layout component
└── page.tsx                 # Homepage
```

### 🧩 Components Directory

```
components/
├── ai-coach/                  # AI Coach feature components
│   ├── AIChatInterface.tsx     # Chat interface with AI responses
│   ├── TradingGuides.tsx        # Educational guides
│   ├── LearningResources.tsx      # Resource library
│   └── ProgressTracker.tsx       # Progress tracking
├── home/                      # Homepage components
│   ├── CoinOverview.tsx         # Main dashboard widget
│   └── LiveDataWrapper.tsx      # Real-time data wrapper
├── SearchModal.tsx             # Global search component
├── Header.tsx                  # Navigation header
└── CandlestickChart.tsx         # Chart component
```

### 📚 Library Directory

```
lib/
├── progress-manager.ts          # Progress tracking system
├── coinmarketcap.actions.ts   # CMC API integration
└── cmc-symbols.ts            # Symbol mapping utilities
```

---

## 🤖 AI Coach Feature

### 🎯 Overview

The AI Coach is a comprehensive educational platform integrated into CoinPulse that provides:

- **Intelligent Q&A System** with 10 knowledge categories
- **Progress Tracking** with achievements and learning paths
- **Free Educational Resources** from reputable sources
- **Interactive Learning Experience** with real-time feedback

### 📚 Knowledge Categories

1. **Cryptocurrency Fundamentals**
   - Bitcoin, Ethereum, blockchain basics
   - Market structure and mechanics
   - Security best practices

2. **Trading Basics**
   - Order types and execution
   - Trading strategies overview
   - Getting started guide

3. **Technical Analysis**
   - Chart reading and patterns
   - Technical indicators (RSI, MACD, etc.)
   - Support and resistance levels

4. **Risk Management**
   - Position sizing and stop-loss
   - Portfolio diversification
   - Risk-reward ratios

5. **Trading Strategies**
   - Day trading techniques
   - Swing trading approaches
   - Advanced strategies

6. **Market Psychology**
   - Emotional control
   - FOMO and fear management
   - Trading discipline

7. **Fundamental Analysis**
   - Project evaluation
   - Tokenomics analysis
   - Due diligence process

8. **Portfolio Management**
   - Asset allocation
   - Rebalancing strategies
   - Performance tracking

9. **Security & Storage**
   - Wallet security
   - Private key protection
   - Best practices

10. **Chart Patterns**
    - Pattern recognition
    - Technical formations
    - Trading signals

### 📊 Progress System

```typescript
interface UserProgress {
  overallProgress: number;        // 0-100%
  completedLessons: number;      // Count of completed activities
  totalLessons: number;         // Fixed at 12
  unlockedAchievements: string[];  // Achievement IDs
  learningPaths: {               // Path progress tracking
    [pathId]: {
      progress: number;         // 0-100%
      completedSteps: number;     // Step count
      totalSteps: number;        // Total steps in path
      startedAt?: Date;         // When path was started
      lastActivity?: Date;      // Last activity timestamp
    };
  };
  achievements: {                 // Achievement tracking
    [achievementId]: {
      progress: number;          // Current progress
      total: number;            // Required total
      unlocked: boolean;        // Achievement status
      unlockedAt?: Date;       // When unlocked
    };
  };
  resourcesCompleted: string[];   // Completed resource IDs
  guidesCompleted: string[];     // Completed guide IDs
  lastUpdated: Date;            // Last update timestamp
}
```

### 🎓 Learning Paths

1. **Crypto Beginner Path** (12 steps, 4 hours)
2. **Technical Analysis Mastery** (15 steps, 8 hours)
3. **Risk Management Pro** (10 steps, 3 hours)
4. **Trading Psychology** (8 steps, 2 hours)

### 🏆 Achievement System

- **First Steps** - Complete your first lesson
- **Chart Reader** - Complete 10 chart analyses
- **Risk Manager** - Complete 5 risk management resources
- **Discipline Master** - Follow trading plan for 30 days
- **Quick Learner** - Complete 5 lessons in one day
- **Analysis Expert** - Complete 20 technical analysis exercises

---

## 🔗 API Integration

### 📊 CoinMarketCap API Integration

```typescript
// Market data fetching
const getMarketData = async () => {
  const data = await cmcFetcher('/global-metrics/quotes/latest');
  return {
    totalMarketCap: data.quote.USD.total_market_cap,
    totalVolume24h: data.quote.USD.total_volume_24h,
    btcDominance: data.quote.USD.bitcoin_dominance_percentage,
    ethDominance: data.quote.USD.ethereum_dominance_percentage
  };
};

// Token search
const searchTokens = async (query: string) => {
  return await cmcFetcher('/search', { query });
};

// Detailed coin information
const getCoinDetails = async (slug: string) => {
  const [details] = await cmcFetcher('/quotes/latest', {
    slug: slug
  });
  return details;
};
```

### 📈 Binance WebSocket Integration

```typescript
// Real-time price updates
const useWebSocket = (symbol: string) => {
  const [price, setPrice] = useState(null);
  
  useEffect(() => {
    const ws = new WebSocket(`${BINANCE_WS_BASE}/${symbol.toLowerCase()}@ticker`);
    
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setPrice(parseFloat(data.c)); // Current price
    };
    
    return () => ws.close();
  }, [symbol]);
  
  return price;
};
```

### 📊 OHLC Data Integration

```typescript
// Candlestick chart data
const getOHLCData = async (symbol: string, interval: string, days: number) => {
  const limit = calculateLimit(interval, days);
  const data = await binanceFetcher(
    `/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`
  );
  
  return data.map(kline => ({
    time: kline[0],
    open: parseFloat(kline[1]),
    high: parseFloat(kline[2]),
    low: parseFloat(kline[3]),
    close: parseFloat(kline[4])
  }));
};
```

---

## 🎨 UI/UX Design

### 🎨 Design System

- **Dark Theme**: Professional dark color palette
- **Responsive Design**: Mobile-first approach
- **Micro-interactions**: Smooth animations and transitions
- **Accessibility**: WCAG 2.1 compliance
- **Performance**: Optimized for 60fps animations

### 🎨 Color Palette

```css
:root {
  --primary: #3b82f6;      /* Blue */
  --secondary: #1e40af;    /* Dark Blue */
  --success: #10b981;      /* Green */
  --warning: #f59e0b;      /* Yellow */
  --error: #ef4444;        /* Red */
  --background: #0f172a;    /* Dark Background */
  --surface: #1e293b;      /* Card Background */
  --text: #f1f5f9;         /* Primary Text */
  --text-secondary: #94a3b8; /* Secondary Text */
}
```

### 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
  .ai-coach-grid {
    grid-template-columns: 1fr;
  }
}

/* Tablet */
@media (min-width: 769px) and (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

/* Desktop */
@media (min-width: 1025px) {
  .ai-coach-grid {
    grid-template-columns: 1fr 1fr;
  }
}
```

---

## 📊 Data Sources

### 🏢 CoinMarketCap API

- **Purpose**: Primary market data provider
- **Endpoints Used**:
  - `/v1/cryptocurrency/map` - Token listings
  - `/v2/cryptocurrency/quotes/latest` - Market data
  - `/v2/cryptocurrency/info` - Token details
  - `/v1/cryptocurrency/search` - Search functionality

### 📈 Binance API

- **Purpose**: Real-time price data & WebSocket streams
- **Endpoints Used**:
  - `/api/v3/klines` - OHLC chart data
  - WebSocket streams - Live price updates
  - Symbol mapping for cross-references

### 🔗 External Educational Resources

- **Binance Academy**: `https://academy.binance.com`
- **TradingView**: `https://www.tradingview.com`
- **BabyPips**: `https://www.babypips.com`
- **Investopedia**: `https://www.investopedia.com`
- **CryptoZombies**: `https://cryptozombies.io`
- **Bitcoin.org**: `https://bitcoin.org`

---

## 🔧 Development

### 🛠️ Development Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit"
  }
}
```

### 🧪 Testing Strategy

```bash
# Run development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Build for production
npm run build
```

### 🔧 Environment Configuration

```env
# CoinMarketCap API Configuration
CMC_API_KEY=your_api_key_here
CMC_BASE_URL=https://pro-api.coinmarketcap.com/v1

# Binance API Configuration
BINANCE_BASE_URL=https://api.binance.com
BINANCE_WS_BASE=wss://stream.binance.com:9443/ws

# Next.js Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

---

## 📚 Documentation

### 📖 Key Documentation Files

- **`AI_COACH_PROGRESS_SYSTEM.md`** - Complete progress system documentation
- **Component Documentation** - Inline JSDoc comments
- **API Documentation** - Route-specific documentation
- **Setup Guide** - Installation and configuration

### 📚 Component Documentation

```typescript
/**
 * AI Chat Interface Component
 * 
 * Provides intelligent trading coach with comprehensive knowledge base
 * 
 * @component
 * @example
 * ```tsx
 * <AIChatInterface />
 * ```
 */
const AIChatInterface = () => {
  // Component implementation
};
```

---

## 🚀 Deployment

### 🐳 Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  coinpulse:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - CMC_API_KEY=${CMC_API_KEY}
```

### 🌐 Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel --prod

# Environment variables in Vercel dashboard
# CMC_API_KEY, BINANCE_BASE_URL, etc.
```

### 🐙 Netlify Deployment

```bash
# Build for production
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=.next

# Redirect configuration
# /ai-coach/* -> /ai-coach/index.html
```

---

## 🤝 Contributing

### 🤝 How to Contribute

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
4. **Run tests** (`npm run test`)
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to the branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### 📝 Development Guidelines

- **Follow TypeScript best practices**
- **Use Tailwind CSS for styling**
- **Write meaningful commit messages**
- **Update documentation for new features**
- **Test on multiple screen sizes**

### 🐛 Bug Reports

- **Use the issue tracker** for bug reports
- **Provide detailed reproduction steps**
- **Include browser and OS information**
- **Add screenshots if applicable

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **[CoinMarketCap](https://coinmarketcap.com/)** - Market data API
- **[Binance](https://www.binance.com/)** - Real-time data and WebSocket
- **[TradingView](https://www.tradingview.com/)** - Charting library
- **[Next.js](https://nextjs.org/)** - React framework
- **[Tailwind CSS](https://tailwindcss.com/)** - CSS framework

---

## 📞 Support & Contact

- **📧 Issues**: [GitHub Issues](https://github.com/adrianhajdin/coinpulse/issues)
- **💬 Discussions**: [GitHub Discussions](https://github.com/adrianhajdin/coinpulse/discussions)
- **📧 Feature Requests**: [GitHub Issues](https://github.com/adrianhajdin/coinpulse/issues/new?template=feature_request)
- **📧 Security Issues**: [Security Policy](https://github.com/adrianhajdin/coinpulse/security)

---

## 🚀 Live Demo

👉 **[Live Demo](https://coinpulse-demo.vercel.app)** - Explore the live application

### 🎯 Demo Features to Try

1. **📊 Market Dashboard** - View real-time market data
2. **🔍 Token Search** - Search for your favorite cryptocurrencies
3. **📈 Chart Analysis** - Interactive candlestick charts
4. **💱 Currency Converter** - Convert between 50+ currencies
5. **🤖 AI Coach** - Chat with the trading coach
6. **📚 Learning Resources** - Explore educational content
7. **📊 Progress Tracking** - Monitor your learning journey

---

<div align="center">
  <br />
  <p>⭐ If you find this project helpful, please consider giving it a star!</p>
  <br />
  <a href="https://github.com/adrianhajdin/coinpulse" target="_blank">
    <img src="https://img.shields.io/github/stars/adrianhajdin/coinpulse?style=social" alt="GitHub Stars" />
  </a>
  <br />
  <br />
  <p>Made with ❤️ by the CoinPulse Team</p>
</div>