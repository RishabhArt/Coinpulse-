'use client';

interface UserProgress {
  overallProgress: number;
  completedLessons: number;
  totalLessons: number;
  unlockedAchievements: string[];
  learningPaths: {
    [pathId: string]: {
      progress: number;
      completedSteps: number;
      totalSteps: number;
      startedAt?: Date;
      lastActivity?: Date;
    };
  };
  achievements: {
    [achievementId: string]: {
      progress: number;
      total: number;
      unlocked: boolean;
      unlockedAt?: Date;
    };
  };
  resourcesCompleted: string[];
  guidesCompleted: string[];
  lastUpdated: Date;
}

const DEFAULT_PROGRESS: UserProgress = {
  overallProgress: 0,
  completedLessons: 0,
  totalLessons: 12,
  unlockedAchievements: ['1', '5'], // First Steps and Quick Learner unlocked by default
  learningPaths: {
    '1': { progress: 0, completedSteps: 0, totalSteps: 12 },
    '2': { progress: 0, completedSteps: 0, totalSteps: 15 },
    '3': { progress: 0, completedSteps: 0, totalSteps: 10 },
    '4': { progress: 0, completedSteps: 0, totalSteps: 8 }
  },
  achievements: {
    '1': { progress: 1, total: 1, unlocked: true, unlockedAt: new Date() },
    '2': { progress: 0, total: 10, unlocked: false },
    '3': { progress: 0, total: 5, unlocked: false },
    '4': { progress: 0, total: 30, unlocked: false },
    '5': { progress: 5, total: 5, unlocked: true, unlockedAt: new Date() },
    '6': { progress: 0, total: 20, unlocked: false }
  },
  resourcesCompleted: [],
  guidesCompleted: [],
  lastUpdated: new Date()
};

class ProgressManager {
  private static instance: ProgressManager;
  private progress: UserProgress;

  private constructor() {
    this.progress = this.loadProgress();
  }

  static getInstance(): ProgressManager {
    if (!ProgressManager.instance) {
      ProgressManager.instance = new ProgressManager();
    }
    return ProgressManager.instance;
  }

  private loadProgress(): UserProgress {
    if (typeof window === 'undefined') {
      return DEFAULT_PROGRESS;
    }

    try {
      const stored = localStorage.getItem('ai-coach-progress');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        if (parsed.learningPaths) {
          Object.keys(parsed.learningPaths).forEach(key => {
            if (parsed.learningPaths[key].startedAt) {
              parsed.learningPaths[key].startedAt = new Date(parsed.learningPaths[key].startedAt);
            }
            if (parsed.learningPaths[key].lastActivity) {
              parsed.learningPaths[key].lastActivity = new Date(parsed.learningPaths[key].lastActivity);
            }
          });
        }
        if (parsed.achievements) {
          Object.keys(parsed.achievements).forEach(key => {
            if (parsed.achievements[key].unlockedAt) {
              parsed.achievements[key].unlockedAt = new Date(parsed.achievements[key].unlockedAt);
            }
          });
        }
        if (parsed.lastUpdated) {
          parsed.lastUpdated = new Date(parsed.lastUpdated);
        }
        return { ...DEFAULT_PROGRESS, ...parsed };
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    }
    return DEFAULT_PROGRESS;
  }

  private saveProgress(): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem('ai-coach-progress', JSON.stringify(this.progress));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }

  getProgress(): UserProgress {
    return { ...this.progress };
  }

  completeResource(resourceId: string): void {
    if (!this.progress.resourcesCompleted.includes(resourceId)) {
      this.progress.resourcesCompleted.push(resourceId);
      this.progress.completedLessons += 1;
      this.updateOverallProgress();
      this.checkAchievements();
      this.progress.lastUpdated = new Date();
      this.saveProgress();
    }
  }

  completeGuide(guideId: string): void {
    if (!this.progress.guidesCompleted.includes(guideId)) {
      this.progress.guidesCompleted.push(guideId);
      this.progress.completedLessons += 1;
      this.updateOverallProgress();
      this.checkAchievements();
      this.progress.lastUpdated = new Date();
      this.saveProgress();
    }
  }

  updateLearningPath(pathId: string, completedSteps: number): void {
    const path = this.progress.learningPaths[pathId];
    if (path) {
      path.completedSteps = Math.min(completedSteps, path.totalSteps);
      path.progress = Math.round((path.completedSteps / path.totalSteps) * 100);
      path.lastActivity = new Date();
      
      if (!path.startedAt) {
        path.startedAt = new Date();
      }

      this.updateOverallProgress();
      this.checkAchievements();
      this.progress.lastUpdated = new Date();
      this.saveProgress();
    }
  }

  updateAchievementProgress(achievementId: string, progress: number): void {
    const achievement = this.progress.achievements[achievementId];
    if (achievement && !achievement.unlocked) {
      achievement.progress = Math.min(progress, achievement.total);
      
      if (achievement.progress >= achievement.total) {
        achievement.unlocked = true;
        achievement.unlockedAt = new Date();
        this.progress.unlockedAchievements.push(achievementId);
      }

      this.updateOverallProgress();
      this.progress.lastUpdated = new Date();
      this.saveProgress();
    }
  }

  private updateOverallProgress(): void {
    const totalPossibleItems = this.progress.totalLessons;
    const completedItems = this.progress.completedLessons;
    this.progress.overallProgress = Math.round((completedItems / totalPossibleItems) * 100);
  }

  private checkAchievements(): void {
    // Check for "Quick Learner" achievement (5 lessons in one day)
    if (this.progress.completedLessons >= 5 && !this.progress.achievements['5'].unlocked) {
      this.progress.achievements['5'].unlocked = true;
      this.progress.achievements['5'].progress = 5;
      this.progress.achievements['5'].unlockedAt = new Date();
      if (!this.progress.unlockedAchievements.includes('5')) {
        this.progress.unlockedAchievements.push('5');
      }
    }

    // Check for "Chart Reader" achievement (10 chart analyses)
    const chartAnalyses = this.progress.resourcesCompleted.filter(id => 
      id.includes('chart') || id.includes('technical')
    ).length;
    if (chartAnalyses >= 10) {
      this.updateAchievementProgress('2', chartAnalyses);
    }

    // Check for "Risk Manager" achievement (5 risk management implementations)
    const riskResources = this.progress.resourcesCompleted.filter(id => 
      id.includes('risk') || id.includes('management')
    ).length;
    if (riskResources >= 5) {
      this.updateAchievementProgress('3', riskResources);
    }

    // Check for "Analysis Expert" achievement (20 technical analysis exercises)
    const analysisResources = this.progress.resourcesCompleted.filter(id => 
      id.includes('analysis') || id.includes('technical') || id.includes('indicator')
    ).length;
    if (analysisResources >= 20) {
      this.updateAchievementProgress('6', analysisResources);
    }
  }

  resetProgress(): void {
    this.progress = { ...DEFAULT_PROGRESS };
    this.saveProgress();
  }

  exportProgress(): string {
    return JSON.stringify(this.progress, null, 2);
  }

  importProgress(progressData: string): boolean {
    try {
      const imported = JSON.parse(progressData);
      this.progress = { ...DEFAULT_PROGRESS, ...imported };
      this.saveProgress();
      return true;
    } catch (error) {
      console.error('Error importing progress:', error);
      return false;
    }
  }
}

export default ProgressManager;
export type { UserProgress };
