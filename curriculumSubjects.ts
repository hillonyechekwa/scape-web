type CurriculumSubject = {
  senior_secondary: {
    general: {
      number_of_subjects: 4;
      selections: {
        core: 4;
        elective: 0;
        total: 4;
      };
      core_subjects: Subject[];
      elective_subjects: Subject[];
    };
    trade_entrepreneurship: {
      number_of_subjects: 4;
      core_count: 0;
      elective_count: 4;
      selections: {
        core: 0;
        elective: 1;
        total: 1;
      };
      core_subjects: Subject[];
      elective_subjects: Subject[];
    };
    track_based: {
      science: {
        number_of_subjects: 3;
        selections: {
          core: 3;
          elective: 0;
          total: 3;
        };
        core_subjects: Subject[];
        elective_subjects: Subject[];
      };
      commercial: {
        number_of_subjects: 2;
        selections: {
          core: 2;
          elective: 0;
          total: 2;
        };
        core_subjects: Subject[];
        elective_subjects: Subject[];
      };
      art: {
        number_of_subjects: 3;
        selections: {
          core: 3;
          elective: 0;
          total: 3;
        };
        core_subjects: Subject[];
        elective_subjects: Subject[];
      };
      common_electives: {
        number_of_subjects: 10;
        selections: {
          core: 0;
          elective: 1;
          total: 1;
        };
        core_subjects: never[];
        elective_subjects: Subject[];
      };
    };
    total_selections: {
      min_total: 8;
      max_total: 9;
      breakdown: "3 General + 1 Trade + 3-5 Track/Electives";
    };
  };
};

type Track = "science_track" | "art_track" | "business_track";

type Subject = {
  name: string;
  code: string;
  level: "JSS" | "SSS";
  track: Track | null;
  type: "core_subject" | "elective_subject";
  category: "compulsory" | "optional";
  exam: "WAEC" | "NECO" | "Both";
  department_restrictions?: Track[];
  notes?: string;
};

// Senior Secondary Core Subjects (SSS1-SSS3)
const generalCompulsorySubjects: Subject[] = [
  {
    name: "English Language",
    code: "ENG",
    level: "SSS",
    track: null,
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Mathematics",
    code: "MATH",
    level: "SSS",
    track: null,
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Civic Education",
    code: "CIVIC",
    level: "SSS",
    track: null,
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Digital Technologies",
    code: "DIGITECH",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    notes: "Not compulsory for your set due to WAEC changes",
  },
];

// Trade/Vocational Subjects
const tradeSubjects: Subject[] = [
  {
    name: "Computer Hardware and Repairs",
    code: "COMP-HW",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    notes: "Not compulsory for your set due to WAEC changes",
  },
  {
    name: "Horticulture And Crop Production",
    code: "HORT-CROP",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    notes: "Not compulsory for your set due to WAEC changes",
  },
  {
    name: "Beauty and Cosmetology",
    code: "BEAUT-COSM",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    notes: "Not compulsory for your set due to WAEC changes",
  },
  {
    name: "Livestock Farming",
    code: "LIVESTOCK",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    notes: "Not compulsory for your set due to WAEC changes",
  },
  {
    name: "Fashion Design and Garment Making",
    code: "FASHION-DESIGN",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    notes: "Not compulsory for your set due to WAEC changes",
  },
];

// Science Track Compulsory Subjects
const scienceCoreSubjects: Subject[] = [
  {
    name: "Physics",
    code: "PHY",
    level: "SSS",
    track: "science_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Chemistry",
    code: "CHEM",
    level: "SSS",
    track: "science_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Biology",
    code: "BIO",
    level: "SSS",
    track: "science_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
];

// Commercial Track Compulsory Subjects
const commercialCoreSubjects: Subject[] = [
  {
    name: "Financial Accounting",
    code: "ACCNT",
    level: "SSS",
    track: "business_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Commerce",
    code: "COMM",
    level: "SSS",
    track: "business_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
];

// Art Track Compulsory Subjects
const artCoreSubjects: Subject[] = [
  {
    name: "Government",
    code: "GOVT",
    level: "SSS",
    track: "art_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "Literature in English",
    code: "LIT-ENG",
    level: "SSS",
    track: "art_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
  {
    name: "History",
    code: "HIST",
    level: "SSS",
    track: "art_track",
    type: "core_subject",
    category: "optional",
    exam: "Both",
  },
];

// Common Electives (All departments but with school restrictions)
const commonElectives: Subject[] = [
  {
    name: "Economics",
    code: "ECONS",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["business_track"],
  },
  {
    name: "Biology",
    code: "BIO",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["science_track"],
  },
  {
    name: "Technical Drawing",
    code: "TECH-DRAW",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["science_track"],
  },
  {
    name: "Food and Nutrition",
    code: "FOOD-NUT",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["science_track"],
  },
  {
    name: "Visual Art/Music",
    code: "VIS-ART-MUSIC",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["art_track"],
  },
  {
    name: "Geography",
    code: "GEOG",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["science_track"],
  },
  {
    name: "Agricultural Science",
    code: "AGRIC",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["science_track"],
  },
  {
    name: "Further Mathematics",
    code: "FUR-MATH",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["science_track"],
  },
  {
    name: "Christian Religious Studies",
    code: "CRS",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["art_track"],
  },
  {
    name: "Marketing",
    code: "MKT",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["business_track"],
  },
  {
    name: "Yoruba/Igbo/Hausa",
    code: "YOR-IGBO-HAUSA",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["art_track"],
  },
  {
    name: "French/Arabic",
    code: "FRN-ARBC",
    level: "SSS",
    track: null,
    type: "elective_subject",
    category: "optional",
    exam: "Both",
    department_restrictions: ["art_track"],
  },
];
