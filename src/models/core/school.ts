import { z } from 'zod';
import { 
  BaseDocument, 
  SoftDelete, 
  PopulatedReference,
  ObjectIdSchema,
  BaseDocumentSchema,
  SoftDeleteSchema,
  IndexDefinition,
  createIndex
} from '@/types/common';

// School status types
export type SchoolStatus = 'active' | 'inactive' | 'pending' | 'suspended';
export type SchoolTier = 'basic' | 'standard' | 'premium' | 'enterprise';
export type SchoolType = 'public' | 'private' | 'international' | 'faith_based';

// School interface
export interface ISchool extends BaseDocument, SoftDelete {
  // Basic school information
  name: string;
  code: string; // Unique school code
  email: string;
  phone: string;
  website?: string;
  status: SchoolStatus;
  tier: SchoolTier;
  type: SchoolType;
  
  // Location information
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode?: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  
  // Administrative information
  principalName: string;
  principalEmail: string;
  principalPhone: string;
  foundedYear?: number;
  motto?: string;
  mission?: string;
  vision?: string;
  
  // Academic structure
  classLevels: string[]; // e.g., ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3']
  subjectsOffered: string[];
  academicSession: string; // e.g., "2023/2024"
  currentTerm: 1 | 2 | 3;
  
  // Staff and student counts
  statistics: {
    totalStudents: number;
    totalTeachers: number;
    totalStaff: number;
    maleStudents: number;
    femaleStudents: number;
    classGroups: number;
    lastUpdated: Date;
  };
  
  // User references
  adminId: PopulatedReference<any>; // Reference to School Admin User
  teacherIds: PopulatedReference<any>[]; // References to Teacher Users
  studentIds: PopulatedReference<any>[]; // References to Student documents
  
  // School facilities and features
  facilities: string[]; // e.g., ['Library', 'Laboratory', 'Sports Field']
  features: {
    careerGuidance: boolean;
    onlineAssessments: boolean;
    parentPortal: boolean;
    progressTracking: boolean;
    analytics: boolean;
  };
  
  // Subscription and billing
  subscription: {
    plan: SchoolTier;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    paymentMethod?: string;
    billingEmail: string;
  };
  
  // School branding
  branding: {
    logo?: string;
    primaryColor: string;
    secondaryColor: string;
    favicon?: string;
  };
  
  // Settings and configuration
  settings: {
    language: string;
    timezone: string;
    dateFormat: string;
    academicCalendar: {
      term1Start: Date;
      term1End: Date;
      term2Start: Date;
      term3Start: Date;
      term3End: Date;
    };
    assessmentSettings: {
      autoGrade: boolean;
      showResults: boolean;
      retakeAllowed: boolean;
    };
  };
  
  // Notifications and communication
  notifications: {
    email: {
      studentProgress: boolean;
      assessmentResults: boolean;
      announcements: boolean;
      billing: boolean;
    };
    sms: {
      urgentAlerts: boolean;
      attendance: boolean;
    };
    push: {
      general: boolean;
      deadlines: boolean;
    };
  };
  
  // Integration and API
  integrations: {
    lmsEnabled: boolean;
    lmsUrl?: string;
    paymentEnabled: boolean;
    smsEnabled: boolean;
    apiKeys?: {
      paystack?: string;
      twilio?: string;
    };
  };
  
  // Performance metrics
  performance: {
    averageStudentPerformance: number;
    studentEngagement: number;
    assessmentCompletion: number;
    teacherActivity: number;
    lastCalculated: Date;
  };
  
  // Documents and media
  documents: {
    type: string;
    name: string;
    url: string;
    uploadDate: Date;
    size: number;
  }[];
  
  // Metadata
  metadata: {
    onboardingCompleted: boolean;
    profileCompleteness: number;
    lastAdminLogin?: Date;
    dataUsage: {
      storageUsed: number;
      studentAccounts: number;
      teacherAccounts: number;
      assessmentsCreated: number;
    };
    compliance: {
      dataPrivacy: boolean;
      termsAccepted: boolean;
      gdprCompliant: boolean;
    };
  };
}

// Validation schemas
export const SchoolStatusSchema = z.enum(['active', 'inactive', 'pending', 'suspended']);
export const SchoolTierSchema = z.enum(['basic', 'standard', 'premium', 'enterprise']);
export const SchoolTypeSchema = z.enum(['public', 'private', 'international', 'faith_based']);

export const AddressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  country: z.string().default('Nigeria'),
  postalCode: z.string().optional(),
  coordinates: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }).optional(),
});

export const SchoolStatisticsSchema = z.object({
  totalStudents: z.number().min(0).default(0),
  totalTeachers: z.number().min(0).default(0),
  totalStaff: z.number().min(0).default(0),
  maleStudents: z.number().min(0).default(0),
  femaleStudents: z.number().min(0).default(0),
  classGroups: z.number().min(0).default(0),
  lastUpdated: z.date(),
});

export const SchoolFeaturesSchema = z.object({
  careerGuidance: z.boolean().default(true),
  onlineAssessments: z.boolean().default(true),
  parentPortal: z.boolean().default(false),
  progressTracking: z.boolean().default(true),
  analytics: z.boolean().default(false),
});

export const SubscriptionSchema = z.object({
  plan: SchoolTierSchema,
  startDate: z.date(),
  endDate: z.date(),
  isActive: z.boolean().default(true),
  paymentMethod: z.string().optional(),
  billingEmail: z.string().email('Invalid billing email'),
});

export const BrandingSchema = z.object({
  logo: z.string().url().optional(),
  primaryColor: z.string().default('#3B82F6'), // blue-500
  secondaryColor: z.string().default('#10B981'), // emerald-500
  favicon: z.string().url().optional(),
});

export const AcademicCalendarSchema = z.object({
  term1Start: z.date(),
  term1End: z.date(),
  term2Start: z.date(),
  term3Start: z.date(),
  term3End: z.date(),
});

export const AssessmentSettingsSchema = z.object({
  autoGrade: z.boolean().default(true),
  showResults: z.boolean().default(true),
  retakeAllowed: z.boolean().default(false),
});

export const SchoolSettingsSchema = z.object({
  language: z.string().default('en'),
  timezone: z.string().default('Africa/Lagos'),
  dateFormat: z.string().default('DD/MM/YYYY'),
  academicCalendar: AcademicCalendarSchema,
  assessmentSettings: AssessmentSettingsSchema,
});

export const NotificationSettingsSchema = z.object({
  email: z.object({
    studentProgress: z.boolean().default(true),
    assessmentResults: z.boolean().default(true),
    announcements: z.boolean().default(true),
    billing: z.boolean().default(true),
  }),
  sms: z.object({
    urgentAlerts: z.boolean().default(true),
    attendance: z.boolean().default(false),
  }),
  push: z.object({
    general: z.boolean().default(true),
    deadlines: z.boolean().default(true),
  }),
});

export const IntegrationsSchema = z.object({
  lmsEnabled: z.boolean().default(false),
  lmsUrl: z.string().url().optional(),
  paymentEnabled: z.boolean().default(false),
  smsEnabled: z.boolean().default(false),
  apiKeys: z.object({
    paystack: z.string().optional(),
    twilio: z.string().optional(),
  }).optional(),
});

export const SchoolPerformanceSchema = z.object({
  averageStudentPerformance: z.number().min(0).max(100).default(0),
  studentEngagement: z.number().min(0).max(100).default(0),
  assessmentCompletion: z.number().min(0).max(100).default(0),
  teacherActivity: z.number().min(0).max(100).default(0),
  lastCalculated: z.date(),
});

export const SchoolDocumentSchema = z.object({
  type: z.string(),
  name: z.string(),
  url: z.string().url(),
  uploadDate: z.date(),
  size: z.number().min(0),
});

export const DataUsageSchema = z.object({
  storageUsed: z.number().min(0).default(0),
  studentAccounts: z.number().min(0).default(0),
  teacherAccounts: z.number().min(0).default(0),
  assessmentsCreated: z.number().min(0).default(0),
});

export const ComplianceSchema = z.object({
  dataPrivacy: z.boolean().default(false),
  termsAccepted: z.boolean().default(false),
  gdprCompliant: z.boolean().default(false),
});

export const SchoolMetadataSchema = z.object({
  onboardingCompleted: z.boolean().default(false),
  profileCompleteness: z.number().min(0).max(100).default(0),
  lastAdminLogin: z.date().optional(),
  dataUsage: DataUsageSchema,
  compliance: ComplianceSchema,
});

// Main School schema
export const SchoolSchema = z.object({
  ...BaseDocumentSchema.shape,
  ...SoftDeleteSchema.shape,
  // Basic information
  name: z.string().min(1, 'School name is required'),
  code: z.string().min(1, 'School code is required'),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(1, 'Phone number is required'),
  website: z.string().url().optional(),
  status: SchoolStatusSchema,
  tier: SchoolTierSchema,
  type: SchoolTypeSchema,
  
  address: AddressSchema,
  
  principalName: z.string().min(1, 'Principal name is required'),
  principalEmail: z.string().email('Invalid principal email'),
  principalPhone: z.string().min(1, 'Principal phone is required'),
  foundedYear: z.number().min(1900).max(new Date().getFullYear()).optional(),
  motto: z.string().optional(),
  mission: z.string().optional(),
  vision: z.string().optional(),
  
  classLevels: z.array(z.string()).default([]),
  subjectsOffered: z.array(z.string()).default([]),
  academicSession: z.string().default('2023/2024'),
  currentTerm: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
  
  statistics: SchoolStatisticsSchema.default({}),
  
  adminId: z.union([ObjectIdSchema, z.any()]),
  teacherIds: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  studentIds: z.array(z.union([ObjectIdSchema, z.any()])).default([]),
  
  facilities: z.array(z.string()).default([]),
  features: SchoolFeaturesSchema.default({}),
  
  subscription: SubscriptionSchema,
  branding: BrandingSchema.default({}),
  settings: SchoolSettingsSchema,
  notifications: NotificationSettingsSchema.default({ email: {}, sms: {}, push: {} }),
  integrations: IntegrationsSchema.default({}),
  performance: SchoolPerformanceSchema.default({}),
  
  documents: z.array(SchoolDocumentSchema).default([]),
  metadata: SchoolMetadataSchema,
});

// Input schemas
export const CreateSchoolSchema = SchoolSchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
  isDeleted: true,
  statistics: true,
  performance: true,
}).extend({
  // Required fields for creation
  adminId: ObjectIdSchema,
  // Default statistics
  statistics: SchoolStatisticsSchema.default({
    totalStudents: 0,
    totalTeachers: 0,
    totalStaff: 0,
    maleStudents: 0,
    femaleStudents: 0,
    classGroups: 0,
    lastUpdated: new Date(),
  }),
  // Default performance
  performance: SchoolPerformanceSchema.default({
    averageStudentPerformance: 0,
    studentEngagement: 0,
    assessmentCompletion: 0,
    teacherActivity: 0,
    lastCalculated: new Date(),
  }),
});

export const UpdateSchoolSchema = SchoolSchema.partial().omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
  adminId: true, // Cannot change admin association
  code: true, // Cannot change school code
});

// Response schema (excludes sensitive fields)
export const SchoolResponseSchema = SchoolSchema.extend({
  integrations: IntegrationsSchema.omit({ apiKeys: true }),
});

// Types
export type CreateSchoolInput = z.infer<typeof CreateSchoolSchema>;
export type UpdateSchoolInput = z.infer<typeof UpdateSchoolSchema>;
export type SchoolResponse = z.infer<typeof SchoolResponseSchema>;

// MongoDB indexes
// export const SchoolIndexes: IndexDefinition[] = [
//   createIndex({ email: 1 }, { unique: true }),
//   createIndex({ code: 1 }, { unique: true }),
//   createIndex({ status: 1 }),
//   createIndex({ tier: 1 }),
//   createIndex({ type: 1 }),
//   createIndex({ 'address.city': 1 }),
//   createIndex({ 'address.state': 1 }),
//   createIndex({ adminId: 1 }),
//   createIndex({ createdAt: -1 }),
//   createIndex({ isDeleted: 1, deletedAt: -1 }),
//   createIndex({ 'subscription.endDate': 1 }),
//   createIndex({ 'performance.lastCalculated': -1 }),
//   createIndex({ 'metadata.onboardingCompleted': 1 }),
// ];

// Collection name
export const SCHOOL_COLLECTION = 'schools';