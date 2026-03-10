import { ISchool, CreateSchoolInput, SchoolResponse } from '@/models/core/school';
import { IUser, UserResponse } from '@/models/core/user';
import { IStudent, StudentResponse } from '@/models/core/student';

// Generate demo school data
export const generateDemoSchools = (
  adminUsers: UserResponse[],
  demoStudents: StudentResponse[]
): SchoolResponse[] => {
  const currentDate = new Date();
  const oneYearFromNow = new Date(currentDate.getTime() + 365 * 24 * 60 * 60 * 1000);

  // Helper to find admin ID safely
  const getAdminId = (email: string, fallback: string) => 
    adminUsers.find(u => u.email === email)?._id || fallback;

  return [
    {
      // --- SCHOOL 1: PRESTIGE HIGH (PREMIUM) ---
      _id: 'school_1',
      name: 'Prestige High School',
      code: 'PHS001',
      email: 'admin@prestigehigh.edu.ng',
      phone: '+2348012345678',
      website: 'https://prestigehigh.edu.ng',
      status: 'active',
      tier: 'premium',
      type: 'private',

      address: {
        street: '123 Education Avenue',
        city: 'Ikeja',
        state: 'Lagos',
        country: 'Nigeria',
        postalCode: '100001',
        coordinates: { latitude: 6.5244, longitude: 3.3792 }
      },

      principalName: 'Dr. Adebayo Johnson',
      principalEmail: 'principal@prestigehigh.edu.ng',
      principalPhone: '+2348023456789',
      foundedYear: 1995,
      motto: 'Knowledge, Character, Excellence',
      mission: 'To provide quality education that develops students academically and morally',
      vision: 'To be a leading institution in educational innovation',

      classLevels: ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'],
      subjectsOffered: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'Further Maths', 'Economics'],
      academicSession: '2024/2025',
      currentTerm: 1,

      statistics: {
        totalStudents: 45,
        totalTeachers: 12,
        totalStaff: 8,
        maleStudents: 23,
        femaleStudents: 22,
        classGroups: 18,
        lastUpdated: currentDate
      },

      adminId: getAdminId('admin@prestigehigh.edu.ng', 'admin_1'),
      teacherIds: ['t1', 't2', 't3', 't4', 't5'],
      studentIds: demoStudents.slice(0, 45).map(s => s._id),

      facilities: ['Library', 'Science Lab', 'Computer Lab', 'Sports Field', 'Art Studio'],
      features: {
        careerGuidance: true,
        onlineAssessments: true,
        parentPortal: true,
        progressTracking: true,
        analytics: true
      },

      subscription: {
        plan: 'premium',
        startDate: new Date('2024-01-01'),
        endDate: oneYearFromNow,
        isActive: true,
        paymentMethod: 'card',
        billingEmail: 'billing@prestigehigh.edu.ng'
      },

      branding: {
        logo: '/school-logos/prestige-high.png',
        primaryColor: '#1E40AF',
        secondaryColor: '#DC2626',
        favicon: '/favicons/prestige-high.ico'
      },

      settings: {
        language: 'en',
        timezone: 'Africa/Lagos',
        dateFormat: 'DD/MM/YYYY',
        academicCalendar: {
          term1Start: new Date('2024-09-09'),
          term1End: new Date('2024-12-13'),
          term2Start: new Date('2025-01-06'),
          term3Start: new Date('2025-04-14'),
          term3End: new Date('2025-07-18')
        },
        assessmentSettings: { autoGrade: true, showResults: true, retakeAllowed: true }
      },

      notifications: {
        email: { studentProgress: true, assessmentResults: true, announcements: true, billing: true },
        sms: { urgentAlerts: true, attendance: true },
        push: { general: true, deadlines: true }
      },

      integrations: {
        lmsEnabled: true,
        lmsUrl: 'https://lms.prestigehigh.edu.ng',
        paymentEnabled: true,
        smsEnabled: true
      },

      performance: {
        averageStudentPerformance: 78,
        studentEngagement: 85,
        assessmentCompletion: 92,
        teacherActivity: 88,
        lastCalculated: currentDate
      },

      documents: [{ type: 'accreditation', name: 'WAEC Cert', url: '/doc1.pdf', uploadDate: currentDate, size: 2048 }],
      metadata: {
        onboardingCompleted: true,
        profileCompleteness: 95,
        lastAdminLogin: currentDate,
        dataUsage: { storageUsed: 356, studentAccounts: 45, teacherAccounts: 12, assessmentsCreated: 67 },
        compliance: { dataPrivacy: true, termsAccepted: true, gdprCompliant: true }
      },
      createdAt: new Date('2024-01-01'),
      updatedAt: currentDate,
      isDeleted: false
    },
    {
      // --- SCHOOL 2: EXCEL COLLEGE (STANDARD) ---
      _id: 'school_2',
      name: 'Excel Comprehensive College',
      code: 'ECC002',
      email: 'admin@excelcollege.edu.ng',
      phone: '+2348098765432',
      website: 'https://excelcollege.edu.ng',
      status: 'active',
      tier: 'standard',
      type: 'public',

      address: {
        street: '456 Learning Boulevard',
        city: 'Surulere',
        state: 'Lagos',
        country: 'Nigeria',
        postalCode: '100012',
        coordinates: { latitude: 6.5000, longitude: 3.3500 }
      },

      principalName: 'Mrs. Chinedu Okoro',
      principalEmail: 'principal@excelcollege.edu.ng',
      principalPhone: '+2348087654321',
      foundedYear: 1985,
      motto: 'Striving for Excellence',
      mission: 'Quality education for all',
      vision: 'A model public school',

      // FIXED: Added missing classLevels and subjects
      classLevels: ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'],
      subjectsOffered: ['Mathematics', 'English', 'Biology', 'Geography', 'Government', 'Commerce'],
      academicSession: '2024/2025',
      currentTerm: 1,

      statistics: {
        totalStudents: 28,
        totalTeachers: 8,
        totalStaff: 5,
        maleStudents: 15,
        femaleStudents: 13,
        classGroups: 12,
        lastUpdated: currentDate
      },

      adminId: getAdminId('admin@excelcollege.edu.ng', 'admin_2'),
      teacherIds: ['t11', 't12', 't13'],
      studentIds: demoStudents.slice(45, 73).map(s => s._id),

      facilities: ['Library', 'Science Lab', 'Assembly Hall'],
      features: {
        careerGuidance: true,
        onlineAssessments: true,
        parentPortal: false,
        progressTracking: true,
        analytics: false
      },

      subscription: {
        plan: 'standard',
        startDate: new Date('2024-02-01'),
        endDate: oneYearFromNow,
        isActive: true,
        billingEmail: 'admin@excelcollege.edu.ng'
      },

      branding: {
        logo: '/school-logos/excel-college.png',
        primaryColor: '#059669',
        secondaryColor: '#7C3AED'
      },

      settings: {
        language: 'en',
        timezone: 'Africa/Lagos',
        dateFormat: 'DD/MM/YYYY',
        academicCalendar: {
          term1Start: new Date('2024-09-09'),
          term1End: new Date('2024-12-13'),
          term2Start: new Date('2025-01-06'),
          term3Start: new Date('2025-04-14'),
          term3End: new Date('2025-07-18')
        },
        assessmentSettings: { autoGrade: true, showResults: true, retakeAllowed: false }
      },

      notifications: {
        email: { studentProgress: true, assessmentResults: true, announcements: true, billing: false },
        sms: { urgentAlerts: true, attendance: false },
        push: { general: true, deadlines: true }
      },

      integrations: { lmsEnabled: false, paymentEnabled: false, smsEnabled: false },

      performance: {
        averageStudentPerformance: 72,
        studentEngagement: 78,
        assessmentCompletion: 85,
        teacherActivity: 82,
        lastCalculated: currentDate
      },

      documents: [],
      metadata: {
        onboardingCompleted: true,
        profileCompleteness: 85,
        lastAdminLogin: currentDate,
        dataUsage: { storageUsed: 128, studentAccounts: 28, teacherAccounts: 8, assessmentsCreated: 34 },
        compliance: { dataPrivacy: true, termsAccepted: true, gdprCompliant: false }
      },
      createdAt: new Date('2024-02-01'),
      updatedAt: currentDate,
      isDeleted: false
    },
    {
      // --- SCHOOL 3: BRILLIANT MINDS (BASIC / PENDING) ---
      _id: 'school_3',
      name: 'Brilliant Minds Academy',
      code: 'BMA003',
      email: 'admin@brilliantminds.edu.ng',
      phone: '+2348076543210',
      status: 'pending',
      tier: 'basic',
      type: 'private',

      address: {
        street: '789 Innovation Road',
        city: 'Victoria Island',
        state: 'Lagos',
        country: 'Nigeria',
        postalCode: '101241',
        coordinates: { latitude: 6.4281, longitude: 3.4219 }
      },

      principalName: 'Mr. Femi Adekunle',
      principalEmail: 'principal@brilliantminds.edu.ng',
      principalPhone: '+2348065432109',
      foundedYear: 2024,
      motto: 'Nurturing Future Leaders',
      mission: '21st Century Innovation',
      vision: 'Leading center of excellence',

      // FIXED: Added missing classLevels and subjects
      classLevels: ['JSS1', 'JSS2', 'JSS3'],
      subjectsOffered: ['Mathematics', 'English', 'Basic Science', 'Computer Studies', 'Social Studies'],
      academicSession: '2024/2025',
      currentTerm: 1,

      statistics: {
        totalStudents: 0,
        totalTeachers: 3,
        totalStaff: 2,
        maleStudents: 0,
        femaleStudents: 0,
        classGroups: 3,
        lastUpdated: currentDate
      },

      adminId: getAdminId('admin@brilliantminds.edu.ng', 'admin_3'),
      teacherIds: ['t16', 't17', 't18'],
      studentIds: [],

      facilities: ['Library', 'Computer Lab', 'Playground'],
      features: {
        careerGuidance: false,
        onlineAssessments: true,
        parentPortal: false,
        progressTracking: true,
        analytics: false
      },

      subscription: {
        plan: 'basic',
        startDate: currentDate,
        endDate: oneYearFromNow,
        isActive: true,
        billingEmail: 'admin@brilliantminds.edu.ng'
      },

      branding: {
        primaryColor: '#7C3AED',
        secondaryColor: '#F59E0B'
      },

      settings: {
        language: 'en',
        timezone: 'Africa/Lagos',
        dateFormat: 'DD/MM/YYYY',
        academicCalendar: {
          term1Start: new Date('2024-09-09'),
          term1End: new Date('2024-12-13'),
          term2Start: new Date('2025-01-06'),
          term3Start: new Date('2025-04-14'),
          term3End: new Date('2025-07-18')
        },
        assessmentSettings: { autoGrade: true, showResults: true, retakeAllowed: true }
      },

      notifications: {
        email: { studentProgress: true, assessmentResults: true, announcements: true, billing: true },
        sms: { urgentAlerts: false, attendance: false },
        push: { general: true, deadlines: true }
      },

      integrations: { lmsEnabled: false, paymentEnabled: false, smsEnabled: false },

      performance: {
        averageStudentPerformance: 0,
        studentEngagement: 0,
        assessmentCompletion: 0,
        teacherActivity: 65,
        lastCalculated: currentDate
      },

      documents: [],
      metadata: {
        onboardingCompleted: false,
        profileCompleteness: 60,
        lastAdminLogin: currentDate,
        dataUsage: { storageUsed: 5.2, studentAccounts: 0, teacherAccounts: 3, assessmentsCreated: 0 },
        compliance: { dataPrivacy: false, termsAccepted: true, gdprCompliant: false }
      },
      createdAt: currentDate,
      updatedAt: currentDate,
      isDeleted: false
    }
  ];
};

// Create school input data for registration
export const demoSchoolInputs: Partial<CreateSchoolInput>[] = [
  {
    name: 'Prestige High School',
    code: 'PHS001',
    email: 'admin@prestigehigh.edu.ng',
    phone: '+2348012345678',
    website: 'https://prestigehigh.edu.ng',
    status: 'active',
    tier: 'premium',
    type: 'private',
    address: {
      street: '123 Education Avenue',
      city: 'Ikeja',
      state: 'Lagos',
      country: 'Nigeria',
      postalCode: '100001'
    },
    principalName: 'Dr. Adebayo Johnson',
    principalEmail: 'principal@prestigehigh.edu.ng',
    principalPhone: '+2348023456789',
    foundedYear: 1995,
    motto: 'Knowledge, Character, Excellence'
  },
  {
    name: 'Excel Comprehensive College',
    code: 'ECC002',
    email: 'admin@excelcollege.edu.ng',
    phone: '+2348098765432',
    website: 'https://excelcollege.edu.ng',
    status: 'active',
    tier: 'standard',
    type: 'public',
    address: {
      street: '456 Learning Boulevard',
      city: 'Surulere',
      state: 'Lagos',
      country: 'Nigeria',
      postalCode: '100012'
    },
    principalName: 'Mrs. Chinedu Okoro',
    principalEmail: 'principal@excelcollege.edu.ng',
    principalPhone: '+2348087654321',
    foundedYear: 1985,
    motto: 'Striving for Excellence in Education'
  }
];

// School response data (without sensitive fields)
export const demoSchoolResponses: SchoolResponse[] = generateDemoSchools([], []).map(school => ({
  ...school,
  integrations: {
    ...school.integrations,
    apiKeys: undefined // Remove sensitive API keys
  }
}));

// Export for easy access
export const demoSchools = generateDemoSchools;