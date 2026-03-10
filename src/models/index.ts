import { z } from 'zod';

// Generic reference type that can be either string ID or populated object
export type PopulatedReference<T> = string | (T & { _id: string });

// ============ USER AND AUTHENTICATION ============

export interface User {
  id: string;
  _id: string; // MongoDB compatible
  email: string;
  password: string; // Added missing password field
  name: string;
  avatarUrl?: string;
  grade: string;
  role: "student" | "school" | "super_admin";
  userType: 'student' | 'school_admin' | 'super_admin'; // Added userType for compatibility
  status: 'active' | 'inactive' | 'suspended' | 'pending'; // Added status
  joinDate: Date;
  emailVerified: boolean;
  emailVerificationToken?: string;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  lastLogin?: Date;
  loginAttempts: number;
  lockUntil?: Date;
  totalPoints: number;
  tasksCompleted: number;
  streakDays: number;
  level: number;
  rank: number;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  isDeleted: boolean;
  deletedAt?: Date;
  
  // Profile references (populated based on userType)
  studentProfile?: PopulatedReference<any>; // Reference to Student
  schoolProfile?: PopulatedReference<any>;  // Reference to School
  adminProfile?: PopulatedReference<any>;   // Reference to Admin/SuperAdmin
  
  // Security and preferences
  twoFactorSecret?: string;
  twoFactorEnabled: boolean;
  preferences: {
    // From original structure
    notifications: boolean;
    soundEffects: boolean;
    theme: "light" | "dark";
    
    // From comprehensive structure
    language: string;
    timezone: string;
    notificationSettings: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
  };
  
  // Metadata
  metadata: {
    registrationSource: string;
    ipAddress?: string;
    userAgent?: string;
    referrer?: string;
  };
}

// User Schema Validation
export const UserSchema = z.object({
  id: z.string(),
  _id: z.string(),
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
  avatarUrl: z.string().url().optional(),
  grade: z.string(),
  role: z.enum(["student", "school", "super_admin"]),
  userType: z.enum(['student', 'school_admin', 'super_admin']),
  status: z.enum(['active', 'inactive', 'suspended', 'pending']),
  joinDate: z.date(),
  emailVerified: z.boolean(),
  emailVerificationToken: z.string().optional(),
  passwordResetToken: z.string().optional(),
  passwordResetExpires: z.date().optional(),
  lastLogin: z.date().optional(),
  loginAttempts: z.number(),
  lockUntil: z.date().optional(),
  totalPoints: z.number(),
  tasksCompleted: z.number(),
  streakDays: z.number(),
  level: z.number(),
  rank: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
  isDeleted: z.boolean(),
  deletedAt: z.date().optional(),
  studentProfile: z.any().optional(),
  schoolProfile: z.any().optional(),
  adminProfile: z.any().optional(),
  twoFactorSecret: z.string().optional(),
  twoFactorEnabled: z.boolean(),
  preferences: z.object({
    notifications: z.boolean(),
    soundEffects: z.boolean(),
    theme: z.enum(["light", "dark"]),
    language: z.string(),
    timezone: z.string(),
    notificationSettings: z.object({
      email: z.boolean(),
      push: z.boolean(),
      sms: z.boolean(),
    }),
  }),
  metadata: z.object({
    registrationSource: z.string(),
    ipAddress: z.string().optional(),
    userAgent: z.string().optional(),
    referrer: z.string().optional(),
  }),
});

// ============ GOALS SYSTEM ============

export interface Goal {
  id: string;
  _id: string; // MongoDB compatible
  userId: string;
  title: string;
  description: string;
  category: "academic" | "career" | "personal" | "skill";
  targetDate?: Date;
  progress: number;
  status: "active" | "completed" | "archived";
  createdAt: Date;
  updatedAt: Date;
  icon: string;
  color: string;
  
  // Additional fields for comprehensive system
  priority: 'low' | 'medium' | 'high';
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  subTasks?: {
    id: string;
    title: string;
    completed: boolean;
  }[];
  reminders?: Date[];
}

export const GoalSchema = z.object({
  id: z.string(),
  _id: z.string(),
  userId: z.string(),
  title: z.string().min(1),
  description: z.string(),
  category: z.enum(["academic", "career", "personal", "skill"]),
  targetDate: z.date().optional(),
  progress: z.number().min(0).max(100),
  status: z.enum(["active", "completed", "archived"]),
  createdAt: z.date(),
  updatedAt: z.date(),
  icon: z.string(),
  color: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  xpReward: z.number(),
  subTasks: z.array(z.object({
    id: z.string(),
    title: z.string(),
    completed: z.boolean(),
  })).optional(),
  reminders: z.array(z.date()).optional(),
});

// ============ ACHIEVEMENTS SYSTEM ============

export interface Achievement {
  id: string;
  _id: string; // MongoDB compatible
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  category: "academic" | "career" | "streak" | "milestone";
  rarity: "common" | "rare" | "epic" | "legendary";
  unlocked: boolean;
  unlockedAt?: Date;
  requirements: {
    type: "xp" | "goals_completed" | "streak_days" | "specific_action";
    threshold: number;
    currentProgress: number;
  };
  
  // Additional fields
  badgeColor: string;
  animation?: string;
  secret: boolean;
}

export const AchievementSchema = z.object({
  id: z.string(),
  _id: z.string(),
  title: z.string().min(1),
  description: z.string(),
  icon: z.string(),
  xpReward: z.number(),
  category: z.enum(["academic", "career", "streak", "milestone"]),
  rarity: z.enum(["common", "rare", "epic", "legendary"]),
  unlocked: z.boolean(),
  unlockedAt: z.date().optional(),
  requirements: z.object({
    type: z.enum(["xp", "goals_completed", "streak_days", "specific_action"]),
    threshold: z.number(),
    currentProgress: z.number(),
  }),
  badgeColor: z.string(),
  animation: z.string().optional(),
  secret: z.boolean(),
});

// ============ CAREER SYSTEM ============

export interface Career {
  id: string;
  _id: string; // MongoDB compatible
  title: string;
  description: string;
  category: string;
  salaryRange: { min: number; max: number; currency: string };
  educationRequired: string[];
  skills: string[];
  growthOutlook: 'high' | 'medium' | 'low';
  color: string;
  progress: number;
  matchPercentage: number;
  icon?: string;
  
  // Additional fields
  demand: 'high' | 'medium' | 'low';
  workEnvironment: string[];
  typicalTasks: string[];
  relatedCareers: string[];
  learningPaths: PopulatedReference<any>[];
}

export const CareerSchema = z.object({
  id: z.string(),
  _id: z.string(),
  title: z.string().min(1),
  description: z.string(),
  category: z.string(),
  salaryRange: z.object({
    min: z.number(),
    max: z.number(),
    currency: z.string().default('USD'),
  }),
  educationRequired: z.array(z.string()),
  skills: z.array(z.string()),
  growthOutlook: z.enum(['high', 'medium', 'low']),
  color: z.string(),
  progress: z.number().min(0).max(100),
  matchPercentage: z.number().min(0).max(100),
  icon: z.string().optional(),
  demand: z.enum(['high', 'medium', 'low']),
  workEnvironment: z.array(z.string()),
  typicalTasks: z.array(z.string()),
  relatedCareers: z.array(z.string()),
  learningPaths: z.array(z.any()),
});

// ============ ASSESSMENT SYSTEM ============

export interface Assessment {
  id: string;
  _id: string; // MongoDB compatible
  title: string;
  description: string;
  questions: AssessmentQuestion[];
  duration: number;
  questionCount: number;
  tags: string[];
  category: "career" | "personality" | "skills" | "academic";
  borderColor: string;
  
  // Additional fields
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  passingScore: number;
  attemptsAllowed: number;
  timeLimit?: number;
  instructions: string;
  resultsTemplate: string;
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  options: AssessmentOption[];
  type: "multiple_choice" | "scale" | "text";
  
  // Additional fields
  required: boolean;
  points: number;
  explanation?: string;
  category?: string;
}

export interface AssessmentOption {
  id: string;
  text: string;
  value: string;
  traits: string[];
  
  // Additional fields
  correct?: boolean;
  points?: number;
  imageUrl?: string;
}

export const AssessmentSchema = z.object({
  id: z.string(),
  _id: z.string(),
  title: z.string().min(1),
  description: z.string(),
  questions: z.array(z.any()), // Will be validated with QuestionSchema
  duration: z.number(),
  questionCount: z.number(),
  tags: z.array(z.string()),
  category: z.enum(["career", "personality", "skills", "academic"]),
  borderColor: z.string(),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  passingScore: z.number(),
  attemptsAllowed: z.number(),
  timeLimit: z.number().optional(),
  instructions: z.string(),
  resultsTemplate: z.string(),
});

export const AssessmentQuestionSchema = z.object({
  id: z.string(),
  text: z.string().min(1),
  options: z.array(z.any()), // Will be validated with OptionSchema
  type: z.enum(["multiple_choice", "scale", "text"]),
  required: z.boolean(),
  points: z.number(),
  explanation: z.string().optional(),
  category: z.string().optional(),
});

export const AssessmentOptionSchema = z.object({
  id: z.string(),
  text: z.string(),
  value: z.string(),
  traits: z.array(z.string()),
  correct: z.boolean().optional(),
  points: z.number().optional(),
  imageUrl: z.string().url().optional(),
});

// ============ WEEKLY PROGRESS ============

export interface WeeklyProgress {
  id: string;
  _id: string; // MongoDB compatible
  userId: string;
  weekStart: Date;
  pointsEarned: number;
  classRank: number;
  totalStudents: number;
  goals: WeeklyGoal[];
  careerSpotlight: string;
  
  // Additional fields
  weekEnd: Date;
  subjectsProgress: {
    subject: string;
    progress: number;
    completedTasks: number;
    totalTasks: number;
  }[];
  attendance: {
    present: number;
    total: number;
    percentage: number;
  };
}

export interface WeeklyGoal {
  id: string;
  title: string;
  target: number;
  completed: number;
  progress: number;
  
  // Additional fields
  category: string;
  priority: 'low' | 'medium' | 'high';
  deadline?: Date;
}

export const WeeklyProgressSchema = z.object({
  id: z.string(),
  _id: z.string(),
  userId: z.string(),
  weekStart: z.date(),
  pointsEarned: z.number(),
  classRank: z.number(),
  totalStudents: z.number(),
  goals: z.array(z.any()), // Will be validated with WeeklyGoalSchema
  careerSpotlight: z.string(),
  weekEnd: z.date(),
  subjectsProgress: z.array(z.object({
    subject: z.string(),
    progress: z.number().min(0).max(100),
    completedTasks: z.number(),
    totalTasks: z.number(),
  })),
  attendance: z.object({
    present: z.number(),
    total: z.number(),
    percentage: z.number().min(0).max(100),
  }),
});

export const WeeklyGoalSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  target: z.number(),
  completed: z.number(),
  progress: z.number().min(0).max(100),
  category: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
  deadline: z.date().optional(),
});

// ============ ACADEMIC PERFORMANCE ============

export interface AcademicPerformance {
  id: string;
  _id: string; // MongoDB compatible
  subject: string;
  progress: number;
  
  // Additional fields
  userId: string;
  grade: string;
  teacher: string;
  assignments: {
    name: string;
    score: number;
    maxScore: number;
    date: Date;
  }[];
  exams: {
    name: string;
    score: number;
    maxScore: number;
    date: Date;
  }[];
  overallGrade: string;
  recommendations: string[];
}

export const AcademicPerformanceSchema = z.object({
  id: z.string(),
  _id: z.string(),
  subject: z.string(),
  progress: z.number().min(0).max(100),
  userId: z.string(),
  grade: z.string(),
  teacher: z.string(),
  assignments: z.array(z.object({
    name: z.string(),
    score: z.number(),
    maxScore: z.number(),
    date: z.date(),
  })),
  exams: z.array(z.object({
    name: z.string(),
    score: z.number(),
    maxScore: z.number(),
    date: z.date(),
  })),
  overallGrade: z.string(),
  recommendations: z.array(z.string()),
});

// ============ AI COMPANION ============

export interface ChatMessage {
  id: string;
  _id: string; // MongoDB compatible
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  avatarUrl?: string;
  
  // Additional fields
  conversationId: string;
  messageType: 'text' | 'image' | 'suggestion' | 'question';
  read: boolean;
  suggestions?: string[];
}

export const ChatMessageSchema = z.object({
  id: z.string(),
  _id: z.string(),
  content: z.string(),
  sender: z.enum(["user", "ai"]),
  timestamp: z.date(),
  avatarUrl: z.string().url().optional(),
  conversationId: z.string(),
  messageType: z.enum(['text', 'image', 'suggestion', 'question']),
  read: z.boolean(),
  suggestions: z.array(z.string()).optional(),
});

// ============ CAREER PATH ============

export interface CareerPath {
  id: string;
  _id: string; // MongoDB compatible
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  imageUrl: string;
  progress: number;
  
  // Additional fields
  userId: string;
  steps: {
    title: string;
    description: string;
    completed: boolean;
    resources: string[];
    estimatedDuration: string;
  }[];
  skills: string[];
  requiredEducation: string[];
  jobOutlook: string;
  averageSalary: string;
}

export const CareerPathSchema = z.object({
  id: z.string(),
  _id: z.string(),
  category: z.string(),
  categoryColor: z.string(),
  title: z.string().min(1),
  description: z.string(),
  imageUrl: z.string().url(),
  progress: z.number().min(0).max(100),
  userId: z.string(),
  steps: z.array(z.object({
    title: z.string(),
    description: z.string(),
    completed: z.boolean(),
    resources: z.array(z.string()),
    estimatedDuration: z.string(),
  })),
  skills: z.array(z.string()),
  requiredEducation: z.array(z.string()),
  jobOutlook: z.string(),
  averageSalary: z.string(),
});

// ============ LEADERBOARD ============

export interface LeaderboardEntry {
  id: string;
  _id: string; // MongoDB compatible
  rank: number;
  name: string;
  avatarUrl?: string;
  xp: number;
  level: number;
  grade: string;
  
  // Additional fields
  userId: string;
  school: string;
  streak: number;
  achievements: number;
  progress: number;
  change: 'up' | 'down' | 'same';
}

export const LeaderboardEntrySchema = z.object({
  id: z.string(),
  _id: z.string(),
  rank: z.number(),
  name: z.string().min(1),
  avatarUrl: z.string().url().optional(),
  xp: z.number(),
  level: z.number(),
  grade: z.string(),
  userId: z.string(),
  school: z.string(),
  streak: z.number(),
  achievements: z.number(),
  progress: z.number().min(0).max(100),
  change: z.enum(['up', 'down', 'same']),
});

// ============ EXPORT TYPES ============

export type {
  User as IUser,
  Goal as IGoal,
  Achievement as IAchievement,
  Career as ICareer,
  Assessment as IAssessment,
  AssessmentQuestion as IAssessmentQuestion,
  AssessmentOption as IAssessmentOption,
  WeeklyProgress as IWeeklyProgress,
  WeeklyGoal as IWeeklyGoal,
  AcademicPerformance as IAcademicPerformance,
  ChatMessage as IChatMessage,
  CareerPath as ICareerPath,
  LeaderboardEntry as ILeaderboardEntry,
};

// ============ EXPORT SCHEMAS ============

// export {
//   UserSchema,
//   GoalSchema,
//   AchievementSchema,
//   CareerSchema,
//   AssessmentSchema,
//   AssessmentQuestionSchema,
//   AssessmentOptionSchema,
//   WeeklyProgressSchema,
//   WeeklyGoalSchema,
//   AcademicPerformanceSchema,
//   ChatMessageSchema,
//   CareerPathSchema,
//   LeaderboardEntrySchema,
// };