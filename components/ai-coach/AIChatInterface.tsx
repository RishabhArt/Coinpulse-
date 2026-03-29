'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, BookOpen, TrendingUp } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  category?: 'trading' | 'crypto' | 'technical' | 'fundamental';
}

const AIChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello! I\'m your AI Trading Coach. I can help you learn about cryptocurrency trading, technical analysis, market strategies, and answer any questions you have. What would you like to learn about today?',
      timestamp: new Date(),
      category: 'trading'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    const lowerMessage = userMessage.toLowerCase();
    
    // Cryptocurrency basics
    if (lowerMessage.includes('cryptocurrency') || lowerMessage.includes('crypto') || lowerMessage.includes('bitcoin') || lowerMessage.includes('ethereum')) {
      return `🪙 **Cryptocurrency Fundamentals**

Cryptocurrency is a digital or virtual form of currency secured by cryptography, making it nearly impossible to counterfeit.

**🔑 Key Features:**
- **Decentralized**: No central authority controls it
- **Blockchain Technology**: Distributed ledger technology
- **Limited Supply**: Most have a fixed maximum supply
- **Global**: Can be sent anywhere instantly

**💰 Major Cryptocurrencies:**
- **Bitcoin (BTC)**: The first and largest cryptocurrency ($45,000+)
- **Ethereum (ETH)**: Smart contract platform ($2,400+)
- **Solana (SOL)**: High-performance blockchain ($120+)
- **Cardano (ADA)**: Proof-of-stake blockchain ($0.45+)

**📊 Why Trade Crypto:**
- 24/7 market availability
- High volatility (opportunities for profit)
- Growing adoption
- Innovative technology

**🎯 Free Learning Resources:**
- **Binance Academy**: academy.binance.com (Free comprehensive courses)
- **Coinbase Learn**: coinbase.com/learn (Beginner-friendly guides)
- **CryptoZombies**: cryptozombies.io (Learn blockchain development)
- **Ethereum.org**: ethereum.org (Official Ethereum documentation)

Would you like me to explain any specific aspect in more detail?`;
    }
    
    // Trading basics
    if (lowerMessage.includes('what is trading') || lowerMessage.includes('explain trading') || lowerMessage.includes('how to trade')) {
      return `📈 **Trading Fundamentals**

Trading is the act of buying and selling financial instruments with the goal of making a profit.

**🎯 Basic Concepts:**
- **Market Orders**: Buy/sell immediately at current price
- **Limit Orders**: Buy/sell at a specific price or better
- **Stop-Loss**: Automatic sell to limit losses
- **Take-Profit**: Automatic sell to secure gains
- **Leverage**: Borrowing funds to increase position size

**💡 Getting Started Steps:**
1. **Education First**: Learn markets and assets
2. **Start Small**: Only trade what you can afford to lose
3. **Choose Strategy**: Day trading, swing trading, or position trading
4. **Technical Analysis**: Learn chart reading and indicators
5. **Risk Management**: Always use stop-losses
6. **Practice**: Use paper trading accounts first

**📚 Free Trading Education:**
- **TradingView**: tradingview.com (Free charts and analysis)
- **BabyPips**: babypips.com (Forex education, applies to crypto)
- **Investopedia**: investopedia.com (Financial terms and concepts)
- **YouTube Channels**: 
  - "The Chart Guys" (Technical analysis)
  - "DataDash" (Cryptocurrency analysis)
  - "CryptoCred" (Trading strategies)

**⚠️ Important Rules:**
- Never risk more than 1-2% per trade
- Always have a trading plan
- Don't trade emotionally
- Keep a trading journal

What specific trading aspect would you like to explore?`;
    }
    
    // Technical analysis
    if (lowerMessage.includes('technical analysis') || lowerMessage.includes('chart') || lowerMessage.includes('indicators') || lowerMessage.includes('rsi') || lowerMessage.includes('macd')) {
      return `📊 **Technical Analysis Mastery**

Technical analysis is the study of price patterns and market statistics to identify trading opportunities.

**🎯 Essential Indicators:**

**📈 Moving Averages (MA):**
- **SMA (Simple)**: Average price over set period
- **EMA (Exponential)**: Gives more weight to recent prices
- **Usage**: Identify trends and potential reversals
- **Free Tool**: TradingView (free version available)

**🔄 RSI (Relative Strength Index):**
- **Range**: 0-100
- **Overbought**: Above 70 (potential sell signal)
- **Oversold**: Below 30 (potential buy signal)
- **Divergence**: Price vs RSI moves in opposite directions

**📊 MACD (Moving Average Convergence Divergence):**
- **Components**: MACD line, signal line, histogram
- **Crossover**: MACD crosses above/below signal line
- **Zero Line**: Above = bullish, below = bearish

**🌊 Bollinger Bands:**
- **Middle Band**: 20-period SMA
- **Upper/Lower**: Standard deviations from middle
- **Usage**: Measure volatility and identify overbought/oversold

**🕯️ Candlestick Patterns:**
- **Doji**: Indecision, potential reversal
- **Hammer**: Bullish reversal at bottom
- **Shooting Star**: Bearish reversal at top
- **Engulfing**: Strong reversal signals

**📚 Free Chart Analysis Resources:**
- **TradingView**: tradingview.com (Best free charts)
- **CryptoCompare**: cryptocompare.com (Free charts and analysis)
- **Coinigy**: coinigy.com (Multi-exchange charts)
- **Chart Patterns Guide**: bulkowski.com (Comprehensive pattern encyclopedia)

**🎯 Practice Tips:**
1. Start with 1-2 indicators, master them first
2. Combine indicators for confirmation
3. Always consider market context
4. Practice on historical data

Want me to explain any specific indicator or pattern?`;
    }
    
    // Risk management
    if (lowerMessage.includes('risk') || lowerMessage.includes('loss') || lowerMessage.includes('money management') || lowerMessage.includes('stop loss')) {
      return `🛡️ **Professional Risk Management**

Risk management is the most crucial aspect of successful trading. Here's how to protect your capital:

**🎯 Golden Rules:**

**1. Position Sizing:**
- **Rule**: Never risk more than 1-2% per trade
- **Formula**: Risk Amount ÷ (Entry Price - Stop Loss) = Position Size
- **Example**: $1,000 account, 1% risk = $10 max loss per trade

**2. Stop-Loss Orders:**
- **Always set before entering** a trade
- **Place below support** (for long positions)
- **Trail stop-loss** as price moves in your favor
- **Never move stop-loss further** from entry

**3. Risk/Reward Ratio:**
- **Minimum**: 1:2 (risk $1 to make $2)
- **Ideal**: 1:3 or higher
- **Calculation**: (Target Price - Entry Price) ÷ (Entry Price - Stop Loss)

**4. Portfolio Management:**
- **Diversify**: Don't put all capital in one trade
- **Correlation**: Trade different cryptocurrencies
- **Maximum Exposure**: Never risk more than 5-10% total portfolio

**💡 Professional Risk Management Tools:**
- **TradingView**: Built-in risk calculator
- **Coinigy**: Portfolio tracking
- **Blockfolio**: Portfolio management app (free)
- **CoinTracker**: Tax and portfolio tracking

**📊 Risk Management Calculator:**
\`\`\`
Account Size: $1,000
Risk per Trade: 1% = $10
Entry Price: $2,400
Stop Loss: $2,280
Position Size: $10 ÷ ($2,400 - $2,280) = 0.083 ETH
\`\`\`

**⚠️ Common Mistakes to Avoid:**
- Revenge trading (trying to win back losses)
- Over-leveraging positions
- Not using stop-losses
- Risking too much per trade
- Trading emotionally

**🎯 Free Risk Management Resources:**
- **Position Size Calculator**: investor.gov (Free calculator)
- **Trading Psychology**: babypips.com (Psychology section)
- **Risk Management Guide**: investopedia.com (Comprehensive guides)

Remember: **Preserve capital first, make profits second!**

Need help calculating position sizes or setting up risk management?`;
    }
    
    // Market strategies
    if (lowerMessage.includes('strategy') || lowerMessage.includes('how to trade') || lowerMessage.includes('day trading') || lowerMessage.includes('swing trading')) {
      return `🎯 **Trading Strategies Guide**

Here are proven trading strategies for cryptocurrency markets:

**📈 Popular Strategies:**

**1. Day Trading:**
- **Timeframe**: Minutes to hours
- **Goal**: Small profits from price movements
- **Requirements**: Constant monitoring, quick decisions
- **Best for**: Experienced traders with time
- **Free Tools**: TradingView alerts, crypto screeners

**2. Swing Trading:**
- **Timeframe**: Days to weeks
- **Goal**: Capture medium-term trends
- **Requirements**: Technical analysis, patience
- **Best for**: Part-time traders
- **Free Resources**: Swing trading strategies on YouTube

**3. Position Trading:**
- **Timeframe**: Weeks to months
- **Goal**: Long-term trend following
- **Requirements**: Fundamental analysis, strong conviction
- **Best for**: Long-term investors
- **Free Tools**: CoinMarketCap, Messari research

**4. Scalping:**
- **Timeframe**: Seconds to minutes
- **Goal**: Ultra-small profits, high volume
- **Requirements**: Advanced skills, low fees
- **Best for**: Professional traders
- **Warning**: High stress, not recommended for beginners

**🎯 Strategy Development:**

**Step 1: Choose Your Style**
- Assess your available time
- Evaluate your risk tolerance
- Consider your personality

**Step 2: Define Entry Rules**
- What indicators confirm entry?
- What price action patterns work?
- What volume conditions exist?

**Step 3: Define Exit Rules**
- Where to take profit?
- Where to place stop-loss?
- When to exit partially?

**Step 4: Backtesting**
- Test on historical data
- Use TradingView's strategy tester
- Start with paper trading

**📚 Free Strategy Resources:**
- **TradingView Strategies**: tradingview.com/scripts (Free strategy library)
- **Crypto Trading Strategies**: reddit.com/r/CryptoCurrency (Community strategies)
- **Technical Analysis Books**: 
  - "Technical Analysis of the Financial Markets" (John Murphy)
  - "Japanese Candlestick Charting Techniques" (Steve Nison)

**🎯 Beginner Strategy to Start:**
1. **Trend Following**: Use 50/200 MA crossover
2. **RSI Confirmation**: Enter when RSI shows momentum
3. **Risk Management**: 1% risk, 1:2 reward
4. **Practice**: Paper trade for 1 month first

**⚠️ Strategy Tips:**
- No strategy guarantees profits
- Combine technical and fundamental analysis
- Adapt strategy to market conditions
- Keep detailed trading journal
- Review and optimize regularly

What type of trading strategy interests you most?`;
    }
    
    // Chart patterns
    if (lowerMessage.includes('chart pattern') || lowerMessage.includes('support') || lowerMessage.includes('resistance') || lowerMessage.includes('trend')) {
      return `📊 **Chart Patterns & Technical Analysis**

**🎯 Key Chart Patterns:**

**📈 Support & Resistance:**
- **Support**: Price level where buying pressure exceeds selling pressure
- **Resistance**: Price level where selling pressure exceeds buying pressure
- **How to Identify**: Previous price turning points
- **Trading**: Buy at support, sell at resistance

**🔺 Triangle Patterns:**
- **Ascending Triangle**: Bullish continuation
- **Descending Triangle**: Bearish continuation
- **Symmetrical Triangle**: Continuation in either direction

**📐 Rectangle/Sideways:**
- **Range Trading**: Buy low, sell high within range
- **Breakout**: Trade when price breaks above/below range

**🌊 Head & Shoulders:**
- **Head & Shoulders Top**: Bearish reversal
- **Inverse Head & Shoulders**: Bullish reversal
- **Target**: Height of pattern projected from breakout

**🕯️ Candlestick Patterns:**
- **Doji**: Indecision, potential reversal
- **Hammer**: Bullish reversal at support
- **Shooting Star**: Bearish reversal at resistance
- **Engulfing**: Strong reversal signals

**📈 Trend Analysis:**
- **Uptrend**: Higher highs, higher lows
- **Downtrend**: Lower highs, lower lows
- **Sideways**: Price moves in range

**🎯 Free Pattern Recognition Resources:**
- **TradingView**: Automatic pattern recognition
- **ChartPatterns.com**: Comprehensive pattern guide
- **Bulkowski's Pattern Site**: bulkowski.com (Pattern statistics)
- **YouTube**: "The Chart Guys" channel

**💡 Pattern Trading Tips:**
1. **Wait for Confirmation**: Don't trade before pattern completes
2. **Volume Matters**: High volume confirms breakouts
3. **Multiple Timeframes**: Check patterns on different timeframes
4. **Risk Management**: Always use stop-losses

**📊 Pattern Recognition Practice:**
- Use TradingView's paper trading
- Practice on historical charts
- Keep pattern journal
- Start with common patterns first

Want me to explain any specific pattern in detail?`;
    }
    
    // Market psychology
    if (lowerMessage.includes('psychology') || lowerMessage.includes('emotions') || lowerMessage.includes('fear') || lowerMessage.includes('greed') || lowerMessage.includes('fomo')) {
      return `🧠 **Trading Psychology Mastery**

**⚠️ Common Psychological Traps:**

**🏃‍♂️ FOMO (Fear Of Missing Out):**
- **Symptom**: Jumping into trades because price is rising
- **Danger**: Buying at tops, missing proper entry
- **Solution**: Stick to your trading plan, don't chase

**😰 Fear and Panic Selling:**
- **Symptom**: Selling during market dips
- **Danger**: Locking in losses, missing recoveries
- **Solution**: Trust your analysis, use stop-losses

**🤑 Greed and Overtrading:**
- **Symptom**: Taking too many positions, risking too much
- **Danger**: Poor risk management, account blowup
- **Solution**: Follow position sizing rules

**🔄 Revenge Trading:**
- **Symptom**: Trying to win back losses immediately
- **Danger**: Emotional decisions, more losses
- **Solution**: Take a break, review your strategy

**🎯 Psychological Discipline:**

**1. Trading Plan:**
- Write down your strategy
- Define entry/exit rules
- Set risk limits
- Review and stick to it

**2. Routine and Habits:**
- Daily market analysis
- Pre-trade checklist
- Post-trade review
- Regular breaks

**3. Mindset Development:**
- Accept losses as part of trading
- Focus on process, not just profits
- Stay objective and analytical
- Learn from mistakes

**📚 Free Psychology Resources:**
- **Trading Psychology Books**:
  - "Trading in the Zone" (Mark Douglas)
  - "The Psychology of Money" (Morgan Housel)
- **YouTube**: "Trader Dante" channel
- **Podcasts**: "Chat With Traders" podcast
- **Reddit**: r/TradingPsychology community

**🧘‍♂️ Mental Techniques:**
- **Meditation**: 10 minutes daily for focus
- **Journaling**: Record emotions and decisions
- **Exercise**: Reduces stress, improves clarity
- **Sleep**: Essential for decision-making

**📊 Psychology Scorecard:**
Rate yourself daily (1-10):
- Followed trading plan?
- Managed emotions?
- Avoided revenge trading?
- Maintained discipline?

**⚡ Quick Tips:**
- Never trade when emotional
- Take breaks after losses
- Celebrate small wins
- Focus on learning, not just earning

Remember: **Trading is 80% psychology, 20% strategy!**

Need help with specific psychological challenges?`;
    }
    
    // Fundamental analysis
    if (lowerMessage.includes('fundamental') || lowerMessage.includes('analysis') || lowerMessage.includes('research') || lowerMessage.includes('whitepaper')) {
      return `🔍 **Fundamental Analysis for Cryptocurrency**

**📊 What is Fundamental Analysis?**
Evaluating a cryptocurrency's intrinsic value by analyzing related economic, financial, and qualitative factors.

**🎯 Key Factors to Analyze:**

**1. Technology & Development:**
- **Whitepaper Quality**: Clear vision and technical details
- **Development Activity**: GitHub commits, team updates
- **Technology Innovation**: Unique features or improvements
- **Scalability**: Can handle growing adoption?

**2. Team & Community:**
- **Development Team**: Experience and transparency
- **Community Strength**: Social media engagement, developer activity
- **Partnerships**: Strategic collaborations
- **Adoption**: Real-world usage cases

**3. Tokenomics:**
- **Supply**: Fixed or inflationary?
- **Distribution**: Fair launch or pre-mined?
- **Utility**: What problem does it solve?
- **Staking/Yield**: Passive income opportunities

**4. Market Metrics:**
- **Market Cap**: Total value of all tokens
- **Trading Volume**: Liquidity and interest
- **Exchange Listings**: Availability on major exchanges
- **Market Dominance**: Position in overall market

**🔍 Free Research Tools:**
- **CoinMarketCap**: coinmarketcap.com (Market data)
- **CoinGecko**: coingecko.com (Alternative data source)
- **Messari**: messari.io (Professional research, some free)
- **Glassnode**: glassnode.com (On-chain analytics)
- **Dune Analytics**: duneanalytics.com (Blockchain data)

**📚 Fundamental Analysis Resources:**
- **Whitepapers**: Always read the original whitepaper
- **GitHub**: Check development activity and code quality
- **Reddit**: Community discussions and sentiment
- **Twitter**: Follow team members and influencers
- **Discord/Telegram**: Community engagement

**🎯 Analysis Framework:**
1. **Problem**: What real-world problem does it solve?
2. **Solution**: How does the technology solve it?
3. **Team**: Who is building it and their track record?
4. **Market**: Is there genuine demand?
5. **Competition**: How does it compare to alternatives?
6. **Risks**: What could go wrong?

**📊 Red Flags to Watch:**
- Anonymous team
- Unrealistic promises
- No working product
- Heavy marketing, little substance
- Centralized control in "decentralized" project

**💡 Pro Tips:**
- Start with well-established projects
- Diversify across different sectors
- Stay updated with project developments
- Join official community channels
- Be skeptical of hype

**🔍 Due Diligence Checklist:**
- [ ] Read whitepaper
- [ ] Check team background
- [ ] Review GitHub activity
- [ ] Analyze tokenomics
- [ ] Research competition
- [ ] Join community channels
- [ ] Check exchange listings
- [ ] Verify partnerships

Want help analyzing a specific cryptocurrency?`;
    }
    
    // Portfolio management
    if (lowerMessage.includes('portfolio') || lowerMessage.includes('diversification') || lowerMessage.includes('allocation') || lowerMessage.includes('investing')) {
      return `💼 **Portfolio Management Strategy**

**🎯 Portfolio Diversification Principles:**

**1. Asset Allocation:**
- **Large Cap (60-70%)**: Bitcoin, Ethereum (stable foundation)
- **Mid Cap (20-30%)**: Solana, Cardano, Avalanche (growth potential)
- **Small Cap (5-15%)**: Newer projects (higher risk/reward)
- **Stablecoins (5-10%)**: USDT, USDC (stability and liquidity)

**2. Sector Diversification:**
- **Payment Systems**: Bitcoin, Litecoin
- **Smart Contracts**: Ethereum, Solana, Cardano
- **DeFi**: Aave, Uniswap, Compound
- **Gaming**: Axie Infinity, Sandbox
- **Privacy**: Monero, Zcash

**3. Risk Management:**
- **Position Sizing**: No more than 5-10% in any single coin
- **Rebalancing**: Quarterly portfolio adjustment
- **Stop-Loss**: Protect against major downturns
- **Take-Profit**: Secure gains periodically

**📊 Free Portfolio Management Tools:**
- **CoinGecko Portfolio**: coingecko.com/portfolio (Free tracking)
- **CoinTracker**: cointracker.io (Tax and portfolio tracking)
- **Blockfolio**: blockfolio.com (Mobile portfolio app)
- **Delta**: delta.app (Advanced portfolio analytics)
- **Zapper**: zapper.fi (DeFi portfolio tracking)

**🎯 Portfolio Strategies:**

**Conservative (Low Risk):**
- 70% Bitcoin/Ethereum
- 20% Large cap altcoins
- 10% Stablecoins

**Balanced (Medium Risk):**
- 50% Bitcoin/Ethereum
- 30% Mid cap altcoins
- 20% Small cap/experimental

**Aggressive (High Risk):**
- 30% Bitcoin/Ethereum
- 40% Mid cap altcoins
- 30% Small cap/high-risk

**📈 Rebalancing Strategy:**
1. **Monthly Review**: Check portfolio performance
2. **Quarterly Rebalance**: Adjust allocations back to targets
3. **Take Profits**: Sell winners that exceed targets
4. **Buy Dips**: Add to underperformers with strong fundamentals

**💡 Portfolio Management Tips:**
- **Dollar Cost Average**: Invest fixed amounts regularly
- **Don't Time the Market**: Time in market beats timing market
- **Emergency Fund**: Keep 3-6 months expenses outside crypto
- **Tax Planning**: Consider tax implications of trades
- **Long-term Perspective**: Don't panic during volatility

**📊 Portfolio Metrics to Track:**
- Total portfolio value
- Percentage allocation by coin
- Profit/loss by position
- Risk exposure
- Correlation between assets

**🎯 Free Learning Resources:**
- **Binance Academy**: academy.binance.com (Portfolio management)
- **Investopedia**: investopedia.com (Investment basics)
- **Reddit**: r/CryptoCurrency (Community discussions)
- **YouTube**: "Andrei Jikh" channel (Personal finance)

**⚠️ Common Portfolio Mistakes:**
- Overconcentration in one coin
- Frequent trading (high fees)
- Ignoring tax implications
- Panic selling during dips
- Not rebalancing regularly

**📋 Portfolio Checklist:**
- [ ] Define investment goals
- [ ] Set risk tolerance
- [ ] Choose allocation strategy
- [ ] Select tracking tools
- [ ] Set rebalancing schedule
- [ ] Plan entry/exit strategy

Need help creating a personalized portfolio strategy?`;
    }
    
    // Security and storage
    if (lowerMessage.includes('security') || lowerMessage.includes('wallet') || lowerMessage.includes('storage') || lowerMessage.includes('safe')) {
      return `🔒 **Cryptocurrency Security & Storage**

**🛡️ Security Best Practices:**

**1. Wallet Security:**
- **Hardware Wallets**: Ledger, Trezor (most secure)
- **Software Wallets**: MetaMask, Trust Wallet (convenient)
- **Exchange Wallets**: Coinbase, Binance (least secure)
- **Paper Wallets**: Offline storage (advanced)

**2. Private Key Protection:**
- **Never share** private keys or seed phrases
- **Store offline** in multiple secure locations
- **Use metal plates** for fire protection
- **Avoid digital storage** (photos, notes apps)

**3. Exchange Security:**
- **2FA Required**: Always enable two-factor authentication
- **Strong Passwords**: Unique, complex passwords
- **Whitelist Addresses**: Limit withdrawal addresses
- **Regular Security**: Change passwords periodically

**🔐 Free Security Tools:**
- **Authy**: 2FA app (better than SMS)
- **LastPass**: Password manager
- **Google Authenticator**: 2FA app
- **Have I Been Pwned**: Check if email compromised

**🏦 Storage Options:**

**Cold Storage (Most Secure):**
- **Hardware Wallets**: $50-200 one-time cost
- **Paper Wallets**: Free but requires technical knowledge
- **Metal Plates**: $20-50 for fireproof storage

**Hot Storage (Convenient):**
- **Software Wallets**: Free, mobile-friendly
- **Exchange Wallets**: Free but risky for large amounts

**🎯 Security Strategy:**
- **Small amounts**: Exchange wallets for trading
- **Medium amounts**: Software wallets for regular use
- **Large amounts**: Hardware wallets for long-term storage

**🚨 Common Security Threats:**
- **Phishing**: Fake websites and emails
- **Malware**: Keyloggers and screen scrapers
- **Social Engineering**: Impersonation scams
- **SIM Swapping**: Mobile account takeover

**📚 Free Security Resources:**
- **Bitcoin.org Security Guide**: bitcoin.org/en/secure-your-wallet
- **Ethereum.org Security**: ethereum.org/en/security
- **Crypto Security Guide**: cryptosecurity.info
- **YouTube**: "The Crypto Lark" security videos

**🔍 Security Checklist:**
- [ ] Enable 2FA on all accounts
- [ ] Use unique passwords everywhere
- [ ] Store private keys offline
- [ ] Create backup copies
- [ ] Test small transactions first
- [ ] Keep software updated
- [ ] Use reputable exchanges only

**💡 Pro Security Tips:**
- Never click suspicious links
- Verify website URLs carefully
- Use dedicated email for crypto
- Keep security measures private
- Test recovery process regularly

**⚡ Emergency Response:**
If compromised:
1. Move funds immediately
2. Change all passwords
3. Enable additional security
4. Report to exchanges
5. Monitor accounts

**🎯 Free Security Education:**
- **Crypto Security Academy**: cryptosecurity.info
- **Binance Academy Security**: academy.binance.com/security
- **Reddit**: r/CryptoSecurity (Community support)

Security is your responsibility - take it seriously!

Need specific security setup guidance?`;
    }
    
    // Default comprehensive response
    return `🎯 **Welcome to Your AI Trading Coach!**

I'm here to help you master cryptocurrency trading with comprehensive, personalized guidance. Here's what I can teach you:

**📚 Core Trading Topics:**
- **Cryptocurrency Fundamentals**: Bitcoin, Ethereum, blockchain technology
- **Technical Analysis**: Charts, indicators, patterns, and trends
- **Trading Strategies**: Day trading, swing trading, position trading
- **Risk Management**: Position sizing, stop-losses, portfolio protection
- **Market Psychology**: Emotional control, discipline, mindset
- **Fundamental Analysis**: Project evaluation, tokenomics, research
- **Portfolio Management**: Diversification, allocation, rebalancing
- **Security & Storage**: Wallet security, best practices

**🎯 Popular Questions I Can Answer:**
- "How do I start trading cryptocurrency?"
- "What is technical analysis and how do I use it?"
- "How do I manage risk in trading?"
- "What are the best trading strategies for beginners?"
- "How do I analyze a cryptocurrency before investing?"
- "How do I secure my cryptocurrency holdings?"
- "What are common trading mistakes to avoid?"
- "How do I create a diversified portfolio?"

**📖 Free Learning Resources I Recommend:**
- **Binance Academy**: academy.binance.com (Comprehensive free courses)
- **TradingView**: tradingview.com (Free charts and analysis tools)
- **Coinbase Learn**: coinbase.com/learn (Beginner-friendly guides)
- **Investopedia**: investopedia.com (Financial concepts and terms)
- **CryptoZombies**: cryptozombies.io (Learn blockchain development)
- **BabyPips**: babypips.com (Trading education, applies to crypto)

**🎓 Structured Learning Path:**
1. **Beginner**: Crypto basics, security fundamentals
2. **Intermediate**: Technical analysis, basic strategies
3. **Advanced**: Risk management, portfolio optimization
4. **Expert**: Market psychology, advanced strategies

**💡 Quick Start Tips:**
- Start with education before trading
- Only invest what you can afford to lose
- Always use stop-losses
- Keep a trading journal
- Practice with paper trading first

**🔥 Ask me anything!** Be specific about what you want to learn, and I'll provide detailed, actionable guidance with free resources to help you succeed.

What would you like to learn about first?`;
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await generateAIResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
        category: 'trading'
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    { icon: TrendingUp, text: 'What is technical analysis?', category: 'technical' },
    { icon: BookOpen, text: 'Explain risk management', category: 'trading' },
    { icon: Sparkles, text: 'How do I start trading?', category: 'crypto' }
  ];

  return (
    <div className="ai-chat-interface">
      <div className="chat-header">
        <div className="header-left">
          <div className="ai-avatar">
            <Bot className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-white font-semibold">AI Trading Coach</h3>
            <p className="text-gray-400 text-sm">Always here to help</p>
          </div>
        </div>
        <div className="header-status">
          <div className="status-dot online"></div>
          <span className="text-green-400 text-sm">Online</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.type}`}>
            <div className="message-avatar">
              {message.type === 'user' ? (
                <User className="w-5 h-5 text-blue-500" />
              ) : (
                <Bot className="w-5 h-5 text-blue-500" />
              )}
            </div>
            <div className="message-content">
              <div className="message-text">
                {message.content}
              </div>
              <div className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="message assistant">
            <div className="message-avatar">
              <Bot className="w-5 h-5 text-blue-500" />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="suggested-questions">
          <p className="text-gray-400 text-sm mb-3">Popular questions:</p>
          <div className="question-buttons">
            {suggestedQuestions.map((question, index) => {
              const Icon = question.icon;
              return (
                <button
                  key={index}
                  onClick={() => setInput(question.text)}
                  className="question-btn"
                >
                  <Icon className="w-4 h-4 text-blue-500" />
                  <span>{question.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="chat-input">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything about trading and cryptocurrency..."
          className="input-field"
          rows={1}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="send-button"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default AIChatInterface;
