import React from 'react';
import AIChatInterface from '@/components/ai-coach/AIChatInterface';
import TradingGuides from '@/components/ai-coach/TradingGuides';
import LearningResources from '@/components/ai-coach/LearningResources';
import ProgressTracker from '@/components/ai-coach/ProgressTracker';

const AICoachPage = () => {
  return (
    <main className="main-container">
      <div className="ai-coach-container">
        {/* Header Section */}
        <section className="ai-coach-header">
          <div className="header-content">
            <h1 className="text-3xl font-bold text-white mb-2">AI Trading Coach</h1>
            <p className="text-gray-400 text-lg">
              Master cryptocurrency trading with personalized AI guidance and comprehensive learning resources
            </p>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="ai-coach-grid">
          {/* Left Column - Chat Interface */}
          <section className="chat-section">
            <AIChatInterface />
          </section>

          {/* Right Column - Learning Resources */}
          <section className="learning-section">
            <div className="learning-content">
              {/* Progress Tracker */}
              <ProgressTracker />
              
              {/* Trading Guides */}
              <TradingGuides />
              
              {/* Learning Resources */}
              <LearningResources />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default AICoachPage;
