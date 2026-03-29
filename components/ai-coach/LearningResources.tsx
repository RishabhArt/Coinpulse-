'use client';

import React, { useState } from 'react';
import { ExternalLink, Video, FileText, Podcast, Github, Book, Star, Clock, Users } from 'lucide-react';
import ProgressManager from '@/lib/progress-manager';

interface Resource {
  id: string;
  title: string;
  type: 'video' | 'article' | 'podcast' | 'tool' | 'book';
  description: string;
  url: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration?: string;
  rating: number;
  views?: string;
  author?: string;
  tags: string[];
  isFree: boolean;
}

const LearningResources = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [manager] = useState(() => ProgressManager.getInstance());

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Binance Academy Beginner Track',
      type: 'article',
      description: 'Complete beginner track covering blockchain fundamentals, cryptocurrency basics, and trading introduction.',
      url: 'https://academy.binance.com/en/track/beginner-track',
      difficulty: 'Beginner',
      duration: '2 hours',
      rating: 4.8,
      author: 'Binance Academy',
      tags: ['bitcoin', 'trading', 'basics'],
      isFree: true
    },
    {
      id: '2',
      title: 'TradingView Technical Analysis Guide',
      type: 'tool',
      description: 'Comprehensive guide to using TradingView for technical analysis, charts, and indicators.',
      url: 'https://www.tradingview.com/scripts/technicalanalysis/',
      difficulty: 'Intermediate',
      duration: '3 hours',
      rating: 4.9,
      views: '850K',
      author: 'TradingView',
      tags: ['technical-analysis', 'charts', 'indicators'],
      isFree: true
    },
    {
      id: '3',
      title: 'BabyPips Risk Management Guide',
      type: 'article',
      description: 'Essential risk management techniques every trader should know to protect their capital.',
      url: 'https://www.babypips.com/learn/forex/summary-risk-management',
      difficulty: 'Intermediate',
      duration: '20 min read',
      rating: 4.7,
      author: 'BabyPips',
      tags: ['risk-management', 'psychology', 'strategy'],
      isFree: true
    },
    {
      id: '4',
      title: 'Investopedia Crypto Trading Strategy',
      type: 'article',
      description: 'Comprehensive cryptocurrency investing strategy and education guide from financial experts.',
      url: 'https://www.investopedia.com/cryptocurrency-strategy-and-education-4689762',
      difficulty: 'Beginner',
      duration: '45 min read',
      rating: 4.6,
      author: 'Investopedia',
      tags: ['bitcoin', 'fundamentals', 'strategy'],
      isFree: true
    },
    {
      id: '5',
      title: 'TradingView Ultimate Tutorial Guide',
      type: 'tool',
      description: 'Master TradingView for technical analysis, charting, and market research with this comprehensive tutorial.',
      url: 'https://www.mindmathmoney.com/articles/the-ultimate-tradingview-tutorial-for-2025-and-beyond',
      difficulty: 'Beginner',
      duration: '30 min',
      rating: 4.8,
      author: 'Mind Math Money',
      tags: ['tradingview', 'tools', 'charts'],
      isFree: true
    },
    {
      id: '6',
      title: 'Investopedia Best Crypto Trading Courses',
      type: 'article',
      description: 'Curated list of the best cryptocurrency trading courses and educational resources.',
      url: 'https://www.investopedia.com/the-best-cryptocurrency-trading-courses-8778166',
      difficulty: 'Advanced',
      duration: '25 min read',
      rating: 4.5,
      author: 'Investopedia',
      tags: ['defi', 'courses', 'advanced'],
      isFree: true
    },
    {
      id: '7',
      title: 'Investopedia Crypto Trading Academy',
      type: 'book',
      description: 'Free crypto trading lesson and educational resources from Investopedia Academy.',
      url: 'https://academy.investopedia.com/pages/crypto-trading-free-lesson',
      difficulty: 'Advanced',
      duration: '45 min read',
      rating: 4.9,
      author: 'Investopedia Academy',
      tags: ['investing', 'fundamentals', 'academy'],
      isFree: true
    },
    {
      id: '8',
      title: 'Trading Psychology Masterclass',
      type: 'video',
      description: 'Understanding and controlling emotions for better trading decisions and long-term success.',
      url: 'https://www.tradingview.com/chart/USOIL/JM9aUZYx-The-Art-of-Technical-Analysis-for-Beginners-part-1/',
      difficulty: 'Intermediate',
      duration: '1 hour',
      rating: 4.7,
      views: '500K',
      author: 'TradingView',
      tags: ['psychology', 'emotions', 'discipline'],
      isFree: true
    },
    {
      id: '9',
      title: 'Bitcoin.org Security Guide',
      type: 'article',
      description: 'Complete guide to securing your cryptocurrency holdings and avoiding common security threats.',
      url: 'https://bitcoin.org/en/secure-your-wallet',
      difficulty: 'Beginner',
      duration: '20 min read',
      rating: 4.9,
      author: 'Bitcoin.org',
      tags: ['security', 'wallet', 'safety'],
      isFree: true
    },
    {
      id: '10',
      title: 'How to Use TradingView Tutorial',
      type: 'tool',
      description: 'Step-by-step tutorial with 32 screenshots to master TradingView platform.',
      url: 'https://www.stopsaving.com/technical-analysis-course/how-to-use-tradingview-tuturial/',
      difficulty: 'Intermediate',
      duration: '2 hours',
      rating: 4.6,
      author: 'StopSaving',
      tags: ['patterns', 'charts', 'technical'],
      isFree: true
    },
    {
      id: '11',
      title: 'CryptoZombies Ethereum Development',
      type: 'video',
      description: 'Learn Ethereum development and smart contracts from scratch with interactive tutorials.',
      url: 'https://cryptozombies.io/',
      difficulty: 'Advanced',
      duration: '4 hours',
      rating: 4.8,
      views: '400K',
      author: 'CryptoZombies',
      tags: ['ethereum', 'development', 'smart-contracts'],
      isFree: true
    },
    {
      id: '12',
      title: 'BabyPips Learn Forex Trading',
      type: 'article',
      description: 'Complete forex trading education that applies to cryptocurrency markets.',
      url: 'https://www.babypips.com/learn/forex',
      difficulty: 'Intermediate',
      duration: '15 min read',
      rating: 4.4,
      author: 'BabyPips',
      tags: ['forex', 'trading', 'analysis'],
      isFree: true
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'article': return FileText;
      case 'podcast': return Podcast;
      case 'tool': return Github;
      case 'book': return Book;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'article': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'podcast': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'tool': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'book': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400';
      case 'Intermediate': return 'text-yellow-400';
      case 'Advanced': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const filteredResources = resources.filter(resource => {
    const typeMatch = selectedType === 'all' || resource.type === selectedType;
    const difficultyMatch = selectedDifficulty === 'all' || resource.difficulty === selectedDifficulty;
    return typeMatch && difficultyMatch;
  });

  const types = ['all', 'video', 'article', 'podcast', 'tool', 'book'];
  const difficulties = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const handleResourceClick = (resource: Resource) => {
    // Mark resource as completed
    manager.completeResource(resource.id);
    
    // Open the resource in a new tab
    window.open(resource.url, '_blank', 'noopener,noreferrer');
  };

  const checkIfCompleted = (resourceId: string) => {
    const progress = manager.getProgress();
    return progress.resourcesCompleted.includes(resourceId);
  };

  return (
    <div className="learning-resources">
      <div className="resources-header">
        <h3 className="text-xl font-bold text-white mb-2">Learning Resources</h3>
        <p className="text-gray-400 text-sm">Free educational content to accelerate your learning</p>
      </div>

      {/* Filters */}
      <div className="resources-filters">
        <div className="filter-group">
          <label className="filter-label">Type:</label>
          <div className="filter-buttons">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`filter-btn ${selectedType === type ? 'active' : ''}`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Level:</label>
          <div className="filter-buttons">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`filter-btn ${selectedDifficulty === difficulty ? 'active' : ''}`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resources List */}
      <div className="resources-list">
        {filteredResources.map((resource) => {
          const Icon = getTypeIcon(resource.type);
          const isCompleted = checkIfCompleted(resource.id);
          
          return (
            <div key={resource.id} className={`resource-item ${isCompleted ? 'completed' : ''}`}>
              <div className="resource-left">
                <div className={`resource-type-icon ${getTypeColor(resource.type)}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="resource-content">
                  <h4 className="resource-title">
                    {resource.title}
                    {resource.isFree && (
                      <span className="free-badge">FREE</span>
                    )}
                  </h4>
                  <p className="resource-description">{resource.description}</p>
                  
                  <div className="resource-meta">
                    <div className="meta-left">
                      <span className={`difficulty-text ${getDifficultyColor(resource.difficulty)}`}>
                        {resource.difficulty}
                      </span>
                      {resource.duration && (
                        <span className="duration-text">
                          <Clock className="w-3 h-3" />
                          {resource.duration}
                        </span>
                      )}
                      {resource.author && (
                        <span className="author-text">
                          <Users className="w-3 h-3" />
                          {resource.author}
                        </span>
                      )}
                    </div>
                    <div className="meta-right">
                      <div className="rating">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-gray-300 text-sm">{resource.rating}</span>
                      </div>
                      {resource.views && (
                        <span className="views-text">{resource.views}</span>
                      )}
                    </div>
                  </div>

                  <div className="resource-tags">
                    {resource.tags.map((tag, index) => (
                      <span key={index} className="resource-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <button 
                className={`resource-link ${isCompleted ? 'completed' : ''}`}
                onClick={() => handleResourceClick(resource)}
                title={isCompleted ? 'Review Resource' : 'Open Resource'}
              >
                <ExternalLink className="w-4 h-4" />
                {isCompleted && <span className="completed-check">✓</span>}
              </button>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="no-resources">
          <p className="text-gray-400">No resources found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

export default LearningResources;
