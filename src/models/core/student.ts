import { z } from 'zod';
import { 
  BaseDocument, 
  SoftDelete, 
  StudentStatus,
  ClassLevel,
  PopulatedReference,
  ObjectIdSchema,
  BaseDocumentSchema,
  SoftDeleteSchema,
  StudentStatusSchema,
  ClassLevelSchema,
} from '@/types/common';


export interface IStudent extends BaseDocument, SoftDelete {
  // Basic information
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female';
  
  // Academic information
  studentId: string; // School-assigned student ID
  classLevel: ClassLevel;
  currentClass?: string;
  admissionNumber?: string;
  admissionDate: Date;
  graduationDate?: Date;
  status: StudentStatus;
  
  // School and user references
  schoolId: PopulatedReference<any>; // Reference to School
  userId: PopulatedReference<any>;   // Reference to User document
  parentIds: PopulatedReference<any>[]; // References to Parent/Guardian documents
  
  // Personal information
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country: string;
    postalCode?: string;
  };
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
    email?: string;
    address?: string;
  };
  
  // Academic records
  subjects: string[]; // Subject names they're enrolled in
  currentGPA?: number;
  cumulativeGPA?: number;
  attendanceRate?: number;
  
  // Assessment and career data
  assessmentResults: PopulatedReference<any>[]; // References to AssessmentResult documents
  careerInterests: string[];
  careerMatches?: {
    career: string;
    matchPercentage: number;
    confidence: number;
  }[];
  
  // Learning and engagement
  learningPaths: PopulatedReference<any>[]; // References to LearningPath documents
  goals: PopulatedReference<any>[]; // References to Goal documents
  achievements: PopulatedReference<any>[]; // References to Achievement documents
  
  // Performance metrics
  performanceMetrics: {
    academicScore: number;
    engagementScore: number;
    progressScore: number;
    lastUpdated: Date;
  };
  
  // Engagement tracking
  engagementData: {
    loginFrequency: number; // logins per week
    sessionDuration: number; // average minutes per session
    assessmentCompletion: number; // percentage
    resourceAccess: number; // resources accessed per week
    lastActive: Date;
  };
  
  // Preferences and settings
  preferences: {
    language: string;
    learningStyle?: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
    notifications: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
    privacy: {
      shareWithParents: boolean;
      shareWithTeachers: boolean;
      sharePerformanceData: boolean;
    };
  };
  
  // Health and special needs
  healthInfo?: {
    bloodGroup?: string;
    allergies?: string[];
    medications?: string[];
    specialNeeds?: string[];
    medicalConditions?: string[];
  };
  
  // Media and documents
  avatar?: string;
  documents?: {
    type: string;
    url: string;
    uploadDate: Date;
  }[];
  
  // Parent/Guardian portal access
  parentPortalAccess: {
    enabled: boolean;
    parentEmails: string[];
    lastParentLogin?: Date;
  };
  
  // Metadata
  metadata: {
    onboardingCompleted: boolean;
    profileCompleteness: number; // percentage
    lastAssessmentDate?: Date;
    nextAssessmentDue?: Date;
    riskFactors?: string[]; // academic, behavioral, etc.
  };
}

// Validation schemas - Exact match to backend
export const AddressSchema = z.object({
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().default('Nigeria'),
  postalCode: z.string().optional(),
});

export const EmergencyContactSchema = z.object({
  name: z.string().min(1),
  relationship: z.string().min(1),
  phone: z.string().min(1),
  email: z.email().optional(),
  address: z.string().optional(),
});

export const CareerMatchSchema = z.object({
  career: z.string(),
  matchPercentage: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
});

export const PerformanceMetricsSchema = z.object({
  academicScore: z.number().min(0).max(100),
  engagementScore: z.number().min(0).max(100),
  progressScore: z.number().min(0).max(100),
  lastUpdated: z.date(),
});

export const EngagementDataSchema = z.object({
  loginFrequency: z.number().min(0),
  sessionDuration: z.number().min(0),
  assessmentCompletion: z.number().min(0).max(100),
  resourceAccess: z.number().min(0),
  lastActive: z.date(),
});

export const StudentPreferencesSchema = z.object({
  language: z.string().default('en'),
  learningStyle: z.enum(['visual', 'auditory', 'kinesthetic', 'reading']).optional(),
  notifications: z.object({
    email: z.boolean().default(true),
    sms: z.boolean().default(false),
    push: z.boolean().default(true),
  }),
  privacy: z.object({
    shareWithParents: z.boolean().default(true),
    shareWithTeachers: z.boolean().default(true),
    sharePerformanceData: z.boolean().default(true),
  }),
});

export const HealthInfoSchema = z.object({
  bloodGroup: z.string().optional(),
  allergies: z.array(z.string()).default([]),
  medications: z.array(z.string()).default([]),
  specialNeeds: z.array(z.string()).default([]),
  medicalConditions: z.array(z.string()).default([]),
});

export const DocumentSchema = z.object({
  type: z.string(),
  url: z.string().url(),
  uploadDate: z.date(),
});

export const ParentPortalAccessSchema = z.object({
  enabled: z.boolean().default(false),
  parentEmails: z.array(z.email()).default([]),
  lastParentLogin: z.date().optional(),
});

export const StudentMetadataSchema = z.object({
  onboardingCompleted: z.boolean().default(false),
  profileCompleteness: z.number().min(0).max(100).default(0),
  lastAssessmentDate: z.date().optional(),
  nextAssessmentDue: z.date().optional(),
  riskFactors: z.array(z.string()).default([]),
});

export const StudentSchema = z.object({
  ...BaseDocumentSchema.shape,
  ...SoftDeleteSchema.shape,
  _id: z.string(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  middleName: z.string().optional(),
  email: z.email('Invalid email format'),
  phone: z.string().optional(),
  dateOfBirth: z.date().optional(),
  gender: z.enum(['male', 'female']).optional(),
  
  studentId: z.string().min(1, 'Student ID is required'),
  classLevel: ClassLevelSchema,
  currentClass: z.string().optional(),
  admissionNumber: z.string().optional(),
  admissionDate: z.date(),
  graduationDate: z.date().optional(),
  status: StudentStatusSchema,
  
  schoolId: z.union([ObjectIdSchema, z.any()]),
  userId: z.union([ObjectIdSchema, z.any()]),
  parentIds: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  
  address: AddressSchema.optional(),
  emergencyContact: EmergencyContactSchema.optional(),
  
  subjects: z.array(z.string()).default([]),
  currentGPA: z.number().min(0).max(4).optional(),
  cumulativeGPA: z.number().min(0).max(4).optional(),
  attendanceRate: z.number().min(0).max(100).optional(),
  
  assessmentResults: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  careerInterests: z.array(z.string()).default([]),
  careerMatches: z.array(CareerMatchSchema).default([]),
  
  learningPaths: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  goals: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  achievements: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  
  performanceMetrics: PerformanceMetricsSchema,
  engagementData: EngagementDataSchema,
  preferences: StudentPreferencesSchema,
  
  healthInfo: HealthInfoSchema.optional(),
  avatar: z.string().url().optional(),
  documents: z.array(DocumentSchema).default([]),
  parentPortalAccess: ParentPortalAccessSchema,
  metadata: StudentMetadataSchema,
});

// Input schemas
export const CreateStudentSchema = StudentSchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
  isDeleted: true,
  performanceMetrics: true,
  engagementData: true,
}).extend({
  // Required fields for creation
  schoolId: ObjectIdSchema,
  userId: ObjectIdSchema,
  // Default performance metrics
  performanceMetrics: PerformanceMetricsSchema.default({
    academicScore: 0,
    engagementScore: 0,
    progressScore: 0,
    lastUpdated: new Date(),
  }),
  // Default engagement data
  engagementData: EngagementDataSchema.default({
    loginFrequency: 0,
    sessionDuration: 0,
    assessmentCompletion: 0,
    resourceAccess: 0,
    lastActive: new Date(),
  }),
});

export const UpdateStudentSchema = StudentSchema.partial().omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
  schoolId: true, // Cannot change school association
  userId: true,   // Cannot change user association
  studentId: true, // Cannot change student ID after creation
});

// Response schema
export const StudentResponseSchema = StudentSchema;

// Types
export type CreateStudentInput = z.infer<typeof CreateStudentSchema>;
export type UpdateStudentInput = z.infer<typeof UpdateStudentSchema>;
export type StudentResponse = z.infer<typeof StudentResponseSchema>;

// Collection name (for reference)
export const STUDENT_COLLECTION = 'students';