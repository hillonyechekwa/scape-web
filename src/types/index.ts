// Central export file for all data models - Updated to match backend structure

// ============ CORE ENTITY MODEL TYPES ============

// User and Authentication
export type { 
  IUser, CreateUserInput, UpdateUserInput, LoginInput, PasswordResetInput, ChangePasswordInput, UserResponse
} from '@/models/core/user';

export type { 
  IStudent, CreateStudentInput, UpdateStudentInput, StudentResponse
} from '@/models/core/student';

export type { 
  ISchool, CreateSchoolInput, UpdateSchoolInput, SchoolResponse,
  SchoolStatus, SchoolTier, SchoolType
} from '@/models/core/school';

// ============ CORE ENTITY SCHEMAS AND RUNTIME VALUES ============

export { 
  UserSchema, CreateUserSchema, UpdateUserSchema, LoginSchema, PasswordResetSchema, ChangePasswordSchema, UserResponseSchema,
  USER_COLLECTION
} from '@/models/core/user';

export { 
  StudentSchema, CreateStudentSchema, UpdateStudentSchema, StudentResponseSchema,
  STUDENT_COLLECTION
} from '@/models/core/student';

export { 
  SchoolSchema, CreateSchoolSchema, UpdateSchoolSchema, SchoolResponseSchema,
  SCHOOL_COLLECTION
} from '@/models/core/school';

// ============ COMPREHENSIVE MODEL TYPES (Extended with Zod Schemas) ============

// Goals System
export interface Goal {
  id: string;
  _id: string; // MongoDB compatible
  userId: string;
  title: string;
  description: string;
  category: 'academic' | 'personal' | 'skill' | 'extracurricular' | 'career';
  targetValue: number;
  currentValue: number;
  progress: number;
  deadline: Date;
  targetDate?: Date; // For backward compatibility
  status: 'not-started' | 'in-progress' | 'completed' | 'archived';
  priority: 'low' | 'medium' | 'high';
  icon?: string;
  color?: string;
  createdAt: Date;
  updatedAt: Date;
  
  // Extended fields
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  subTasks?: {
    id: string;
    title: string;
    completed: boolean;
  }[];
  reminders?: Date[];
}

export const GoalSchema = {
  id: z.string(),
  _id: z.string(),
  userId: z.string(),
  title: z.string().min(1, 'Goal title is required'),
  description: z.string(),
  category: z.enum(['academic', 'personal', 'skill', 'extracurricular', 'career']),
  targetValue: z.number().min(0),
  currentValue: z.number().min(0),
  progress: z.number().min(0).max(100),
  deadline: z.date(),
  targetDate: z.date().optional(),
  status: z.enum(['not-started', 'in-progress', 'completed', 'archived']),
  priority: z.enum(['low', 'medium', 'high']),
  icon: z.string().optional(),
  color: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium'),
  xpReward: z.number().default(10),
  subTasks: z.array(z.object({
    id: z.string(),
    title: z.string(),
    completed: z.boolean(),
  })).optional(),
  reminders: z.array(z.date()).optional(),
};

// Extended User interface for UI components (Compatible with IUser)
export interface AppUser {
  id: string;
  _id?: string;
  email: string;
  name: string;
  avatarUrl?: string;
  grade: string;
  role: "student" | "school" | "super_admin";
  userType: 'student' | 'school_admin' | 'super_admin';
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  joinDate: Date;
  emailVerified: boolean;
  totalPoints: number;
  tasksCompleted: number;
  streakDays: number;
  level: number;
  rank: number;
  preferences: {
    notifications: boolean;
    soundEffects: boolean;
    theme: "light" | "dark";
    language: string;
    timezone: string;
    notificationSettings: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
  };
  
  // Extended fields for UI
  studentProfile?: any;
  schoolProfile?: any;
  lastLogin?: Date;
}

export const AppUserSchema = {
  id: z.string(),
  _id: z.string(),
  email: z.string().email(),
  name: z.string().min(1),
  avatarUrl: z.string().url().optional(),
  grade: z.string(),
  role: z.enum(["student", "school", "super_admin"]),
  userType: z.enum(['student', 'school_admin', 'super_admin']),
  status: z.enum(['active', 'inactive', 'suspended', 'pending']),
  joinDate: z.date(),
  emailVerified: z.boolean(),
  totalPoints: z.number(),
  tasksCompleted: z.number(),
  streakDays: z.number(),
  level: z.number(),
  rank: z.number(),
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
  studentProfile: z.any().optional(),
  schoolProfile: z.any().optional(),
  lastLogin: z.date().optional(),
};

// Achievements System
export interface Achievement {
  id: string;
  _id?: string;
  userId: string;
  name: string;
  title?: string; // For backward compatibility
  description: string;
  icon: string;
  points: number;
  xpReward?: number; // For backward compatibility
  unlocked: boolean;
  unlockedAt?: Date;
  category: 'academic' | 'engagement' | 'milestone' | 'career' | 'streak';
  progress: number;
  createdAt: Date;
  
  // Extended fields
  rarity?: 'common' | 'rare' | 'epic' | 'legendary';
  requirements?: {
    type: string;
    threshold: number;
    currentProgress: number;
  };
  badgeColor?: string;
}

export const AchievementSchema = {
  id: z.string(),
  _id: z.string(),
  userId: z.string(),
  name: z.string().min(1),
  title: z.string().optional(),
  description: z.string(),
  icon: z.string(),
  points: z.number(),
  xpReward: z.number().optional(),
  unlocked: z.boolean(),
  unlockedAt: z.date().optional(),
  category: z.enum(['academic', 'engagement', 'milestone', 'career', 'streak']),
  progress: z.number().min(0).max(100),
  createdAt: z.date(),
  rarity: z.enum(['common', 'rare', 'epic', 'legendary']).default('common'),
  requirements: z.object({
    type: z.string(),
    threshold: z.number(),
    currentProgress: z.number(),
  }),
  badgeColor: z.string(),
};

// Career System
export interface Career {
  id: string;
  _id?: string;
  title: string;
  description: string;
  category: string;
  salaryRange: {
    min: number;
    max: number;
    currency: string;
  };
  educationRequired: string;
  skills: string[];
  demand: 'Low' | 'Medium' | 'High';
  growth: string;
  matchScore: number;
  matchPercentage?: number; // For backward compatibility
  progress?: number; // For backward compatibility
  color?: string; // For backward compatibility
  icon?: string; // For backward compatibility
  
  // Extended fields
  workEnvironment?: string[];
  typicalTasks?: string[];
  relatedCareers?: string[];
  learningPaths?: any[];
}

export const CareerSchema = {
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
  educationRequired: z.string(),
  skills: z.array(z.string()),
  demand: z.enum(['Low', 'Medium', 'High']),
  growth: z.string(),
  matchScore: z.number().min(0).max(100),
  matchPercentage: z.number().min(0).max(100).optional(),
  progress: z.number().min(0).max(100).optional(),
  color: z.string().optional(),
  icon: z.string().optional(),
  workEnvironment: z.array(z.string()).default([]),
  typicalTasks: z.array(z.string()).default([]),
  relatedCareers: z.array(z.string()).default([]),
  learningPaths: z.array(z.any()).default([]),
};

// Assessment System
export interface Assessment {
  id: string;
  _id?: string;
  title: string;
  description: string;
  completed: boolean;
  score: number;
  maxScore: number;
  takenAt: Date;
  
  // Extended fields for compatibility
  questions?: any[];
  duration?: number;
  questionCount?: number;
  tags?: string[];
  category?: "career" | "personality" | "skills" | "academic";
  borderColor?: string;
}

export const AssessmentSchema = {
  id: z.string(),
  _id: z.string(),
  title: z.string().min(1),
  description: z.string(),
  completed: z.boolean(),
  score: z.number().min(0),
  maxScore: z.number().min(0),
  takenAt: z.date(),
  questions: z.array(z.any()).optional(),
  duration: z.number().optional(),
  questionCount: z.number().optional(),
  tags: z.array(z.string()).optional(),
  category: z.enum(["career", "personality", "skills", "academic"]).optional(),
  borderColor: z.string().optional(),
};

// Weekly Progress
export interface WeeklyProgress {
  id: string;
  _id?: string;
  week: string;
  progress: number;
  userId?: string; // For compatibility
  weekStart?: Date; // For compatibility
  pointsEarned?: number; // For compatibility
  classRank?: number; // For compatibility
  totalStudents?: number; // For compatibility
  goals?: any[]; // For compatibility
  careerSpotlight?: string; // For compatibility
  
  // Extended fields
  weekEnd?: Date;
  subjectsProgress?: {
    subject: string;
    progress: number;
    completedTasks: number;
    totalTasks: number;
  }[];
}

export const WeeklyProgressSchema = {
  id: z.string(),
  _id: z.string(),
  week: z.string(),
  progress: z.number().min(0).max(100),
  userId: z.string().optional(),
  weekStart: z.date().optional(),
  pointsEarned: z.number().optional(),
  classRank: z.number().optional(),
  totalStudents: z.number().optional(),
  goals: z.array(z.any()).optional(),
  careerSpotlight: z.string().optional(),
  weekEnd: z.date().optional(),
  subjectsProgress: z.array(z.object({
    subject: z.string(),
    progress: z.number().min(0).max(100),
    completedTasks: z.number(),
    totalTasks: z.number(),
  })).optional(),
};

// Academic Performance
export interface AcademicPerformance {
  id: string;
  _id?: string;
  subject: string;
  score: number;
  progress?: number; // For backward compatibility
  
  // Extended fields
  userId?: string;
  grade?: string;
  teacher?: string;
  assignments?: {
    name: string;
    score: number;
    maxScore: number;
    date: Date;
  }[];
  overallGrade?: string;
}

export const AcademicPerformanceSchema = {
  id: z.string(),
  _id: z.string(),
  subject: z.string(),
  score: z.number().min(0).max(100),
  progress: z.number().min(0).max(100).optional(),
  userId: z.string().optional(),
  grade: z.string().optional(),
  teacher: z.string().optional(),
  assignments: z.array(z.object({
    name: z.string(),
    score: z.number(),
    maxScore: z.number(),
    date: z.date(),
  })).optional(),
  overallGrade: z.string().optional(),
};

// Career Path
export interface CareerPath {
  id: string;
  _id?: string;
  title: string;
  description: string;
  matchPercentage: number;
  skills: string[];
  education: string[];
  
  // Extended fields for compatibility
  category?: string;
  categoryColor?: string;
  imageUrl?: string;
  progress?: number;
  userId?: string;
}

export const CareerPathSchema = {
  id: z.string(),
  _id: z.string(),
  title: z.string().min(1),
  description: z.string(),
  matchPercentage: z.number().min(0).max(100),
  skills: z.array(z.string()),
  education: z.array(z.string()),
  category: z.string().optional(),
  categoryColor: z.string().optional(),
  imageUrl: z.string().url().optional(),
  progress: z.number().min(0).max(100).optional(),
  userId: z.string().optional(),
};

// Leaderboard
export interface LeaderboardEntry {
  id: string;
  _id?: string;
  rank: number;
  name: string;
  points: number;
  xp?: number; // For backward compatibility
  avatarUrl: string;
  
  // Extended fields
  userId?: string;
  level?: number;
  grade?: string;
  school?: string;
  streak?: number;
}

export const LeaderboardEntrySchema = {
  id: z.string(),
  _id: z.string(),
  rank: z.number(),
  name: z.string().min(1),
  points: z.number(),
  xp: z.number().optional(),
  avatarUrl: z.string().url(),
  userId: z.string().optional(),
  level: z.number().optional(),
  grade: z.string().optional(),
  school: z.string().optional(),
  streak: z.number().optional(),
};

// Chat System
export interface ChatMessage {
  id: string;
  _id?: string;
  userId: string;
  message: string;
  content?: string; // For backward compatibility
  timestamp: Date;
  isUser: boolean;
  sender?: "user" | "ai"; // For backward compatibility
  avatarUrl?: string; // For backward compatibility
  
  // Extended fields
  conversationId?: string;
  messageType?: 'text' | 'image' | 'suggestion';
  read?: boolean;
}

export const ChatMessageSchema = {
  id: z.string(),
  _id: z.string(),
  userId: z.string(),
  message: z.string(),
  content: z.string().optional(),
  timestamp: z.date(),
  isUser: z.boolean(),
  sender: z.enum(["user", "ai"]).optional(),
  avatarUrl: z.string().url().optional(),
  conversationId: z.string().optional(),
  messageType: z.enum(['text', 'image', 'suggestion']).optional(),
  read: z.boolean().optional(),
};

//curriculum and track results

export interface SubjectResult {
  code: string;
  name: string;
  score: number;
  grade: string;
}

export const SubjectResultSchema = {
  code: z.string(),
  name: z.string(),
  score: z.number().min(0).max(100),
  grade: z.string()
};

export interface CareerPathway {
  career: string;
  suitability: 'Very High' | 'High' | 'Medium';
  reason: string;
}

export const CareerPathwaySchema = {
  career: z.string(),
  suitability: z.enum(['Very High', 'High', 'Medium']),
  reason: z.string()
};

export interface TrackResult {
  id: string;
  _id?: string; // MongoDB compatible
  studentName: string;
  track: 'science_track' | 'business_track' | 'art_track';
  selections: {
    general: string[];
    trade: string[];
    track_core: string[];
    electives: string[];
  };
  results: SubjectResult[];
  careerPathways: CareerPathway[];
}

export const TrackResultSchema = {
  id: z.string(),
  _id: z.string().optional(),
  studentName: z.string(),
  track: z.enum(['science_track', 'business_track', 'art_track']),
  selections: z.object({
    general: z.array(z.string()),
    trade: z.array(z.string()),
    track_core: z.array(z.string()),
    electives: z.array(z.string())
  }),
  results: z.array(z.object(SubjectResultSchema)),
  careerPathways: z.array(z.object(CareerPathwaySchema))
};


// ================================================
// Career Suggestion Engine - Types
// ===============================================

// - Psychometric types ----
export type Cluster = 'STEM'| 'Humanities' | 'Management';

export type QuestionPhase = | 'general' | 'deterministic_L1' | 'deterministic_L2' | 'clustered';


export interface TraitScore {
  cluster: Cluster;
  trait: string; // Analytical, Empathy
  value: number;
}

export interface QuestionOption{
  optoinText: string;
  traitScores: TraitScore[];
}

export interface Question {
  id: string;
  questionText: string;
  options: QuestionOption[];
}


export interface categorisedQuestion{
  phase: QuestionPhase;
  level?: 'junior'  | 'senior';
  clusterFocus?: Cluster;
  question: Question;
}

export interface AnsweredQuestion{
  categorisedQuestion: categorisedQuestion;
  selectedOptionIndex: number;
}

export interface StudentSession{
  studentId: string;
  level: 'junior'| 'senior';
  answeredQuestions: AnsweredQuestion[];
  studiedSubjects: string[];
}


//------------Career Node Types---------------
export interface CareerTrait{
  trait: string;
  weight: number;
}

export interface LearningPathCriteria{
  difficulty: number;
  requiredModules: string[]
}

export interface CareerNode{
  _id: string;
  name: string;
  level: 'broad' | 'field' | 'specialization';
  description?: string;
  associatedTraits: CareerTrait[];
  relevantSubjects?:  string[];
  learningPathCriteria?: LearningPathCriteria;
  minimumScoreThreshold?: number //only in specs
  children?: CareerNode[];
}

export interface TransferableSkillsEntry{
  fromSpecialization: string;
  toSpecializations: string[];
  sharedTraits: string[]
  rationale: string;
}

export interface CareerGuidanceSystem{
  careerNodes: CareerNode[];
  transferableSkillsMap: TransferableSkillsEntry[];
}

//---------------Engine intermediate types----------------
export type TraitVector = Map<string, number>;

export interface ClusterScores{
  STEM: number;
  Humanities: number;
  Management: number;
}

export interface UnmeasuredTrait{
  trait: string;
  weight: number;
  reason: string;
}

//--------------Engine output types--------------------
export type RecommendationType = 'primary' | 'transferable' | 'gap';

export interface SubjectGap{
  subject: string;
  requiredBy: string; //career name
}

export interface ThresholdStatus{
  required: number | null;
  actual: number;
  status: 'met' | 'near-miss' | 'gap' | 'no-threshold';
  softPenalty: number; //0-1 multiplier applied to similarity score
}

export interface CareerRecommendation {
  careerNode: CareerNode;
  similarityScore: number;
  adjustedSimilarityScore: number;
  aggregateScore: number;
  type: RecommendationType;
  thresholdStatus: ThresholdStatus;
  unmeasuredTraits: UnmeasuredTrait[];
  subjectGaps: SubjectGap[];
  transferableFrom? :{
    careerName: string;
    sharedTraits: string[];
    rationale: string;
  };
}

export interface SuggestionResult{
  studentId: string;
  dominantCluster: Cluster;
  clusterScores: ClusterScores;
  recommendations: CareerRecommendation[];
  unusedTraits: string[];
}

// ============ TYPE ALIASES FOR COMPATIBILITY ============

export type {
  Goal as IGoal,
  AppUser as IAppUser,
  Achievement as IAchievement,
  Career as ICareer,
  Assessment as IAssessment,
  WeeklyProgress as IWeeklyProgress,
  AcademicPerformance as IAcademicPerformance,
  CareerPath as ICareerPath,
  LeaderboardEntry as ILeaderboardEntry,
  ChatMessage as IChatMessage,
  TrackResult as ITrackResult
};

// ============ COMMON TYPES AND UTILITIES ============

// Generic reference type that can be either string ID or populated object
export type PopulatedReference<T> = string | (T & { _id: string });

// Re-export common types and utilities
export * from './common';

// ============ SCHEMA UTILITIES ============

import { z } from 'zod';

// Helper function to create validated objects
export function createValidatedObject<T>(schema: any, data: any): T {
  return schema.parse(data);
}

// Helper function for partial updates
export function createPartialUpdateSchema<T>(schema: any): z.ZodType<Partial<T>> {
  return schema.partial();
}

// ============ EXPORT ALL SCHEMAS ============

// export {
//   GoalSchema,
//   AppUserSchema,
//   AchievementSchema,
//   CareerSchema,
//   AssessmentSchema,
//   WeeklyProgressSchema,
//   AcademicPerformanceSchema,
//   CareerPathSchema,
//   LeaderboardEntrySchema,
//   ChatMessageSchema,
// };