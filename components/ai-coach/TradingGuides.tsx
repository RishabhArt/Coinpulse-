'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, TrendingUp, Shield, Brain, Target, Zap } from 'lucide-react';
import ProgressManager from '@/lib/progress-manager';

interface Guide {
  id: string;
  title: string;
  icon: React.ElementType;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  topics: string[];
  isExpanded?: boolean;
  resourceUrl?: string;
}

const TradingGuides = () => {
  const [expandedGuides, setExpandedGuides] = useState<Set<string>>(new Set());
  const [manager] = useState(() => ProgressManager.getInstance());

  const guides: Guide[] = [
    {
      id: '1',
      title: 'Cryptocurrency Fundamentals',
      icon: BookOpen,
      difficulty: 'Beginner',
      duration: '15 min',
      description: 'Learn the basics of cryptocurrency, blockchain technology, and how digital currencies work.',
      topics: [
        'What is cryptocurrency?',
        'Understanding blockchain technology',
        'Types of cryptocurrencies',
        'How crypto markets work',
        'Security best practices'
      ],
      resourceUrl: 'https://academy.binance.com/en/track/beginner-track'
    },
    {
      id: '2',
      title: 'Technical Analysis Basics',
      icon: TrendingUp,
      difficulty: 'Beginner',
      duration: '20 min',
      description: 'Master chart reading, technical indicators, and pattern recognition for trading decisions.',
      topics: [
        'Reading candlestick charts',
        'Support and resistance levels',
        'Moving averages (SMA & EMA)',
        'RSI and MACD indicators',
        'Common chart patterns'
      ],
      resourceUrl: 'https://www.tradingview.com/scripts/technicalanalysis/'
    },
    {
      id: '3',
      title: 'Risk Management Strategies',
      icon: Shield,
      difficulty: 'Intermediate',
      duration: '25 min',
      description: 'Protect your capital with professional risk management techniques and position sizing.',
      topics: [
        'Position sizing rules',
        'Stop-loss and take-profit orders',
        'Risk-reward ratios',
        'Portfolio diversification',
        'Psychology of risk management'
      ],
      resourceUrl: 'https://www.babypips.com/learn/forex/summary-risk-management'
    },
    {
      id: '4',
      title: 'Trading Psychology',
      icon: Brain,
      difficulty: 'Intermediate',
      duration: '20 min',
      description: 'Master the mental aspects of trading and overcome common psychological barriers.',
      topics: [
        'Controlling emotions',
        'Avoiding FOMO and FUD',
        'Developing discipline',
        'Learning from losses',
        'Maintaining consistency'
      ],
      resourceUrl: 'https://www.tradingview.com/chart/USOIL/JM9aUZYx-The-Art-of-Technical-Analysis-for-Beginners-part-1/'
    },
    {
      id: '5',
      title: 'Advanced Trading Strategies',
      icon: Target,
      difficulty: 'Advanced',
      duration: '30 min',
      description: 'Explore sophisticated trading strategies used by professional traders.',
      topics: [
        'Swing trading techniques',
        'Day trading strategies',
        'Scalping methods',
        'Algorithmic trading basics',
        'Market making strategies'
      ],
      resourceUrl: 'https://www.investopedia.com/the-best-cryptocurrency-trading-courses-8778166'
    },
    {
      id: '6',
      title: 'Market Analysis Techniques',
      icon: Zap,
      difficulty: 'Advanced',
      duration: '25 min',
      description: 'Combine technical and fundamental analysis for comprehensive market insights.',
      topics: [
        'Fundamental analysis',
        'Market sentiment analysis',
        'On-chain metrics',
        'News trading strategies',
        'Cross-market analysis'
      ],
      resourceUrl: 'https://www.investopedia.com/cryptocurrency-strategy-and-education-4689762'
    }
  ];

  const toggleGuide = (guideId: string) => {
    const newExpanded = new Set(expandedGuides);
    if (newExpanded.has(guideId)) {
      newExpanded.delete(guideId);
    } else {
      newExpanded.add(guideId);
    }
    setExpandedGuides(newExpanded);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Advanced': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const handleStartLearning = (guideId: string, guide: Guide) => {
    // Mark guide as completed
    manager.completeGuide(guideId);
    
    // Open the resource in a new tab
    if (guide.resourceUrl) {
      window.open(guide.resourceUrl, '_blank', 'noopener,noreferrer');
    }
    
    // Update progress for related learning path
    if (guide.difficulty === 'Beginner') {
      manager.updateLearningPath('1', 1);
    } else if (guide.difficulty === 'Intermediate') {
      manager.updateLearningPath('2', 1);
    } else if (guide.difficulty === 'Advanced') {
      manager.updateLearningPath('3', 1);
    }
  };

  const checkIfCompleted = (guideId: string) => {
    const progress = manager.getProgress();
    return progress.guidesCompleted.includes(guideId);
  };

  return (
    <div className="trading-guides">
      <div className="guides-header">
        <h3 className="text-xl font-bold text-white mb-2">Trading Guides</h3>
        <p className="text-gray-400 text-sm">Structured learning paths for all skill levels</p>
      </div>

      <div className="guides-list">
        {guides.map((guide) => {
          const Icon = guide.icon;
          const isExpanded = expandedGuides.has(guide.id);
          const isCompleted = checkIfCompleted(guide.id);
          
          return (
            <div key={guide.id} className={`guide-item ${isCompleted ? 'completed' : ''}`}>
              <button
                onClick={() => toggleGuide(guide.id)}
                className="guide-header"
              >
                <div className="guide-left">
                  <div className="guide-icon">
                    <Icon className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="guide-info">
                    <h4 className="text-white font-semibold">{guide.title}</h4>
                    <div className="guide-meta">
                      <span className={`difficulty-badge ${getDifficultyColor(guide.difficulty)}`}>
                        {guide.difficulty}
                      </span>
                      <span className="duration text-gray-400">• {guide.duration}</span>
                      {isCompleted && (
                        <span className="completed-badge text-green-400">✓ Completed</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="guide-toggle">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </div>
              </button>

              <div className={`guide-content ${isExpanded ? 'expanded' : ''}`}>
                <p className="text-gray-300 text-sm mb-3">{guide.description}</p>
                <div className="guide-topics">
                  <h5 className="text-white font-medium mb-2">Topics covered:</h5>
                  <ul className="topics-list">
                    {guide.topics.map((topic, index) => (
                      <li key={index} className="topic-item">
                        <div className="topic-bullet"></div>
                        <span className="text-gray-300 text-sm">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  onClick={() => handleStartLearning(guide.id, guide)}
                  className={`start-learning-btn ${isCompleted ? 'completed-btn' : ''}`}
                >
                  {isCompleted ? 'Review Guide' : 'Start Learning'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TradingGuides;
