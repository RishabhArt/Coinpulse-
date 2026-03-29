'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Target, Clock, CheckCircle, Circle, BarChart3, Award, Zap, Brain, Shield } from 'lucide-react';
import ProgressManager from '@/lib/progress-manager';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  progress: number;
  total: number;
  unlocked: boolean;
  category: 'basics' | 'analysis' | 'strategy' | 'psychology';
}

interface LearningPath {
  id: string;
  title: string;
  description: string;
  progress: number;
  totalSteps: number;
  completedSteps: number;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

const ProgressTracker = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [progress, setProgress] = useState(ProgressManager.getInstance().getProgress());
  const [manager] = useState(() => ProgressManager.getInstance());

  useEffect(() => {
    // Update progress when component mounts
    setProgress(manager.getProgress());
    
    // Listen for storage changes (for multi-tab support)
    const handleStorageChange = () => {
      setProgress(manager.getProgress());
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [manager]);

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first trading lesson',
      icon: Trophy,
      progress: progress.achievements['1']?.progress || 0,
      total: progress.achievements['1']?.total || 1,
      unlocked: progress.achievements['1']?.unlocked || false,
      category: 'basics'
    },
    {
      id: '2',
      title: 'Chart Reader',
      description: 'Read and analyze 10 candlestick charts',
      icon: BarChart3,
      progress: progress.achievements['2']?.progress || 0,
      total: progress.achievements['2']?.total || 10,
      unlocked: progress.achievements['2']?.unlocked || false,
      category: 'analysis'
    },
    {
      id: '3',
      title: 'Risk Manager',
      description: 'Implement proper risk management in 5 trades',
      icon: Shield,
      progress: progress.achievements['3']?.progress || 0,
      total: progress.achievements['3']?.total || 5,
      unlocked: progress.achievements['3']?.unlocked || false,
      category: 'strategy'
    },
    {
      id: '4',
      title: 'Discipline Master',
      description: 'Follow your trading plan for 30 days straight',
      icon: Target,
      progress: progress.achievements['4']?.progress || 0,
      total: progress.achievements['4']?.total || 30,
      unlocked: progress.achievements['4']?.unlocked || false,
      category: 'psychology'
    },
    {
      id: '5',
      title: 'Quick Learner',
      description: 'Complete 5 lessons in one day',
      icon: Zap,
      progress: progress.achievements['5']?.progress || 0,
      total: progress.achievements['5']?.total || 5,
      unlocked: progress.achievements['5']?.unlocked || false,
      category: 'basics'
    },
    {
      id: '6',
      title: 'Analysis Expert',
      description: 'Complete 20 technical analysis exercises',
      icon: BarChart3,
      progress: progress.achievements['6']?.progress || 0,
      total: progress.achievements['6']?.total || 20,
      unlocked: progress.achievements['6']?.unlocked || false,
      category: 'analysis'
    }
  ];

  const learningPaths: LearningPath[] = [
    {
      id: '1',
      title: 'Crypto Beginner Path',
      description: 'Master the fundamentals of cryptocurrency',
      progress: progress.learningPaths['1']?.progress || 0,
      totalSteps: progress.learningPaths['1']?.totalSteps || 12,
      completedSteps: progress.learningPaths['1']?.completedSteps || 0,
      estimatedTime: '4 hours',
      difficulty: 'Beginner'
    },
    {
      id: '2',
      title: 'Technical Analysis Mastery',
      description: 'Become proficient in chart analysis',
      progress: progress.learningPaths['2']?.progress || 0,
      totalSteps: progress.learningPaths['2']?.totalSteps || 15,
      completedSteps: progress.learningPaths['2']?.completedSteps || 0,
      estimatedTime: '8 hours',
      difficulty: 'Intermediate'
    },
    {
      id: '3',
      title: 'Risk Management Pro',
      description: 'Learn professional risk management techniques',
      progress: progress.learningPaths['3']?.progress || 0,
      totalSteps: progress.learningPaths['3']?.totalSteps || 10,
      completedSteps: progress.learningPaths['3']?.completedSteps || 0,
      estimatedTime: '3 hours',
      difficulty: 'Intermediate'
    },
    {
      id: '4',
      title: 'Trading Psychology',
      description: 'Master the mental game of trading',
      progress: progress.learningPaths['4']?.progress || 0,
      totalSteps: progress.learningPaths['4']?.totalSteps || 8,
      completedSteps: progress.learningPaths['4']?.completedSteps || 0,
      estimatedTime: '2 hours',
      difficulty: 'Advanced'
    }
  ];

  const categories = [
    { id: 'all', label: 'All', icon: Trophy },
    { id: 'basics', label: 'Basics', icon: CheckCircle },
    { id: 'analysis', label: 'Analysis', icon: BarChart3 },
    { id: 'strategy', label: 'Strategy', icon: Target },
    { id: 'psychology', label: 'Psychology', icon: Brain }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === selectedCategory);

  const totalAchievements = achievements.length;
  const unlockedAchievements = achievements.filter(a => a.unlocked).length;
  const overallProgress = progress.overallProgress;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400';
      case 'Intermediate': return 'text-yellow-400';
      case 'Advanced': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const simulateProgress = (pathId: string, steps: number) => {
    manager.updateLearningPath(pathId, steps);
    setProgress(manager.getProgress());
  };

  const simulateResourceCompletion = () => {
    manager.completeResource(`resource-${Date.now()}`);
    setProgress(manager.getProgress());
  };

  const resetProgress = () => {
    manager.resetProgress();
    setProgress(manager.getProgress());
  };

  return (
    <div className="progress-tracker">
      <div className="tracker-header">
        <h3 className="text-xl font-bold text-white mb-2">Your Progress</h3>
        <p className="text-gray-400 text-sm">Track your learning journey and achievements</p>
        <div className="tracker-actions">
          <button 
            onClick={simulateResourceCompletion}
            className="simulate-btn"
          >
            Simulate Lesson Complete
          </button>
          <button 
            onClick={resetProgress}
            className="reset-btn"
          >
            Reset Progress
          </button>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="overall-progress">
        <div className="progress-stats">
          <div className="stat-item">
            <div className="stat-value">{overallProgress}%</div>
            <div className="stat-label">Complete</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{unlockedAchievements}</div>
            <div className="stat-label">Achievements</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{progress.completedLessons}</div>
            <div className="stat-label">Lessons</div>
          </div>
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${overallProgress}%` }}
          ></div>
        </div>
      </div>

      {/* Learning Paths */}
      <div className="learning-paths">
        <h4 className="text-white font-semibold mb-3">Learning Paths</h4>
        <div className="paths-list">
          {learningPaths.map((path) => (
            <div key={path.id} className="path-item">
              <div className="path-left">
                <div className="path-info">
                  <h5 className="path-title">{path.title}</h5>
                  <p className="path-description">{path.description}</p>
                  <div className="path-meta">
                    <span className={`difficulty ${getDifficultyColor(path.difficulty)}`}>
                      {path.difficulty}
                    </span>
                    <span className="time">
                      <Clock className="w-3 h-3" />
                      {path.estimatedTime}
                    </span>
                  </div>
                  <div className="path-actions">
                    <button 
                      onClick={() => simulateProgress(path.id, path.completedSteps + 1)}
                      className="progress-btn"
                      disabled={path.completedSteps >= path.totalSteps}
                    >
                      {path.completedSteps >= path.totalSteps ? 'Completed' : 'Complete Step'}
                    </button>
                  </div>
                </div>
              </div>
              <div className="path-progress">
                <div className="progress-circle">
                  <svg className="progress-svg" viewBox="0 0 36 36">
                    <path
                      className="progress-bg"
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="progress-fill-circle"
                      strokeDasharray={`${path.progress}, 100`}
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="progress-text">
                    <span className="progress-percent">{path.progress}%</span>
                  </div>
                </div>
                <div className="progress-details">
                  <span className="completed-steps">{path.completedSteps}/{path.totalSteps}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="achievements-section">
        <div className="achievements-header">
          <h4 className="text-white font-semibold">Achievements</h4>
          <div className="achievement-categories">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="achievements-grid">
          {filteredAchievements.map((achievement) => {
            const Icon = achievement.icon;
            const progressPercent = Math.round((achievement.progress / achievement.total) * 100);
            
            return (
              <div 
                key={achievement.id} 
                className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="achievement-icon">
                  <Icon className={`w-6 h-6 ${achievement.unlocked ? 'text-yellow-400' : 'text-gray-500'}`} />
                </div>
                <div className="achievement-content">
                  <h5 className="achievement-title">{achievement.title}</h5>
                  <p className="achievement-description">{achievement.description}</p>
                  
                  {!achievement.unlocked && (
                    <div className="achievement-progress">
                      <div className="progress-bar-small">
                        <div 
                          className="progress-fill-small" 
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                      <span className="progress-text-small">
                        {achievement.progress}/{achievement.total}
                      </span>
                    </div>
                  )}
                  
                  {achievement.unlocked && (
                    <div className="achievement-badge">
                      <Award className="w-4 h-4 text-yellow-400" />
                      <span>Unlocked</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
