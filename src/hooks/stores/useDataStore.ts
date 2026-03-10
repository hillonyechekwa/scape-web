// src/stores/useDataStore.ts
import { create } from 'zustand';
import { demoData, generateDemoData } from '@/data/demo-data';
import { 
  UserResponse, 
  StudentResponse,
  Goal, 
  Achievement, 
  Career, 
  Assessment, 
  WeeklyProgress, 
  AcademicPerformance, 
  CareerPath,
  // TrackResult
} from '@/types';

interface DataStore {
  // State
  user: UserResponse;
  student: StudentResponse;
  goals: Goal[];
  achievements: Achievement[];
  careers: Career[];
  assessments: Assessment[];
  weeklyProgress: WeeklyProgress[];
  academicPerformance: AcademicPerformance[];
  careerPaths: CareerPath[];
  // trackResult: TrackResult[];
  
  // Actions
  updateGoalProgress: (goalId: string, progress: number) => void;
  addGoal: (goalData: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => void;
  unlockAchievement: (achievementId: string) => void;
  resetDemoData: () => void;
  generateNewDemoData: () => void;
}

export const useDataStore = create<DataStore>((set) => ({
  // Initialize with demo data
  ...generateDemoData(),

  updateGoalProgress: (goalId: string, progress: number) => {
    set((state) => ({
      goals: state.goals.map(goal => 
        goal.id === goalId 
          ? { ...goal, progress, updatedAt: new Date() }
          : goal
      ),
    }));
  },

  addGoal: (goalData: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal_${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      icon: '🎯',
      color: '#3B82F6'
    };
    set((state) => ({ 
      goals: [...state.goals, newGoal] 
    }));
  },

  unlockAchievement: (achievementId: string) => {
    set((state) => ({
      achievements: state.achievements.map(ach =>
        ach.id === achievementId && !ach.unlocked
          ? { ...ach, unlocked: true, unlockedAt: new Date() }
          : ach
      ),
    }));
  },

  resetDemoData: () => {
    set(generateDemoData());
  },

  generateNewDemoData: () => {
    set(generateDemoData());
  },
}));