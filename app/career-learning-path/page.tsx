"use client"

import { useState } from "react"
import { useRouter } from 'next/navigation'
import { Sidebar } from "@/src/components/ui/sidebar"
import { CareerHeader } from "@/src/components/ui/career-learning-path/career-learning-header"
import { CareerTabs } from "@/src/components/ui/career-learning-path/career-tabs"
import { LearningJourney } from "@/src/components/ui/career-learning-path/learning-journey"
import { SkillTracker } from "@/src/components/ui/career-learning-path/skill-tracker"
import { CourseProgressJourney } from "@/src/components/ui/career-learning-path/course-progress-journey"
import { CurriculumTracker } from "@/src/components/ui/career-learning-path/curriculum-tracker"
import { AssignmentsProjects } from "@/src/components/ui/career-learning-path/assignments-projects"
import { CareerSidebarCard } from "@/src/components/ui/career-learning-path/career-sidebar-card"
import { UniversalSearch } from "@/src/components/ui/universal-search"
import { Footprints, Clipboard, PanelsTopLeft, Cake, Microwave, Soup, Clock, Check, LockKeyhole } from "lucide-react"

const CHEF_CAREER_DATA = {
  name: "Chef",
  description:
    "A chef is a professional cook and tradesman who is proficient in all aspects of food preparation, often focusing on a particular cuisine.",
  matchPercentage: 85,
  category: "Commercial-Related",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDBWKCJsCt9b2h2eizssnIIxW1AL_jeZ5y5agOlRwcaGjgqZDHZniygBplXywUyuTdPT7xY8y-dlZvIXg3FXmbGXypUsHVdi_bo8wIKU6oRm6sJeUplgvhr1ZSNZLknBgGVYTovDQ8uOFhoiSfRF1sCc9bfSp5koihMCiRCsnn9qUHTFK3BNjky0PqpceUEa6Kqd_bA8ycyIZQVt00t3elDR-Q3JmlZJfnbdxV6NCRxHlO164I57MeAVPIZeaG3knMF7jotygXndN8",
}

const LEARNING_JOURNEY = [
  {
    level: "Jss1",
    subjects: [
      { name: "Home Economics", type: "Compulsory" as const },
      { name: "Basic Science", type: "Compulsory" as const },
      { name: "Fine Art", type: "Optional" as const },
    ],
  },
  {
    level: "Jss2",
    subjects: [
      { name: "Home Economics", type: "Compulsory" as const },
      { name: "Business Studies", type: "Compulsory" as const },
    ],
  },
  {
    level: "Jss3",
    subjects: [{ name: "Agricultural Science", type: "Compulsory" as const }],
  },
  {
    level: "Ss1",
    subjects: [
      { name: "Chemistry", type: "Compulsory" as const },
      { name: "Biology", type: "Optional" as const },
    ],
  },
  {
    level: "Ss2",
    subjects: [{ name: "Food and Nutrition", type: "Compulsory" as const }],
  },
  {
    level: "Ss3",
    subjects: [{ name: "Economics", type: "Optional" as const }],
  },
]

const SKILLS = [
  { name: "Creativity", percentage: 80 },
  { name: "Time Management", percentage: 65 },
  { name: "Teamwork", percentage: 92 },
  { name: "Attention to Detail", percentage: 75 },
]

const PROGRESS_MILESTONES = [
  { id: 1, label: "First Recipe", icon: "", completed: true, current: false },
  { id: 2, label: "Kitchen Safety", icon: "", completed: true, current: false },
  { id: 3, label: "Baking Basics", icon: "", completed: false, current: true },
  { id: 4, label: "Grilling 101", icon: "", completed: false, current: false },
  { id: 5, label: "World Cuisine", icon: "", completed: false, current: false },
]

const CURRICULUM_ITEMS = [
  { id: 1, name: "Basic Science (JSS1)", subject: "Science", progress: 100, status: "completed" as const },
  { id: 2, name: "Home Economics (JSS2)", subject: "Home Economics", progress: 60, status: "in-progress" as const },
  { id: 3, name: "Chemistry (SS1)", subject: "Chemistry", progress: 0, status: "upcoming" as const },
  { id: 4, name: "Food and Nutrition (SS2)", subject: "Food & Nutrition", progress: 0, status: "locked" as const },
]

const ASSIGNMENTS = [
  {
    id: 1,
    name: "Bake a Simple Cake",
    subject: "Home Economics",
    dueDate: "Oct 25, 2023",
    status: "in-progress" as const,
  },
  {
    id: 2,
    name: "Photosynthesis Report",
    subject: "Basic Science",
    dueDate: "Oct 28, 2023",
    status: "pending" as const,
  },
  {
    id: 3,
    name: "Safety in the Kitchen Poster",
    subject: "Home Economics",
    dueDate: "Oct 15, 2023",
    status: "submitted" as const,
  },
  {
    id: 4,
    name: "Business Plan Project",
    subject: "Business Studies",
    dueDate: "Oct 12, 2023",
    status: "overdue" as const,
  },
]

const FOUNDATION_DATA = {
  goals: [
    "Complete secondary education with focus on relevant subjects",
    "Develop basic cooking skills and food safety knowledge",
    "Build foundation in nutrition and food science",
    "Understand kitchen operations and equipment",
  ],
  activities: [
    "Participate in Home Economics practical sessions",
    "Join cooking clubs or workshops",
    "Assist in family meal preparation",
    "Learn about Nigerian cuisine basics",
  ],
  milestones: [
    "Food Safety Certificate",
    "Basic Cooking Competency",
    "Understanding of Nutrition Principles",
    "Kitchen Equipment Proficiency",
  ],
}

const SALARY_DATA = [
  { level: "Entry-Level", salary: "₦60,000 - ₦120,000", experience: "0-2 years" },
  { level: "Mid-Level", salary: "₦150,000 - ₦350,000", experience: "3-7 years" },
  { level: "Senior-Level", salary: "₦400,000 - ₦800,000+", experience: "8+ years" },
]

 const handleSearch = (query: string) => {
    console.log("Universal search for:", query)
  }




export default function CareerLearningPathPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("Learning Path")
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  console.log("Career Learning Path Page Loaded")
  console.log("Active Tab:", activeTab)

  const handleBack = () => {
    console.log("Navigating back")
    router.back()
  }

  const handleAssignmentClick = (assignmentId: number) => {
    console.log("Viewing assignment:", assignmentId)
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-slate-200">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden bg-black/50 backdrop-blur-sm transition-all duration-300"
          onClick={closeSidebar}
        />
      )}

      {/* Fixed Hamburger Button for Mobile */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-md hover:bg-slate-100 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center md:hidden"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6 text-slate-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Sidebar - Fixed and Scrollable on Desktop, Drawer on Mobile */}
      <div
        className={`
          fixed md:sticky top-0 left-0 z-40 h-screen
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:block w-64 flex-shrink-0
          bg-white border-r border-slate-200
        `}
      >
        <div className="h-full overflow-y-auto">
          <Sidebar />
        </div>
      </div>

      {/* Universal Search Component */}
          <UniversalSearch onSearch={handleSearch} />

      {/* Main Content - Adjusted to be beside sidebar */}
      <main
        className={`
          flex-1 p-3 sm:p-4 md:p-6 lg:p-8 w-full min-h-screen overflow-y-auto
          transition-all duration-300 ease-in-out
          md:ml-0
        `}
      >
        {/* Mobile Header Spacing for Fixed Hamburger */}
        <div className="md:hidden h-16 mb-4"></div>

        {/* Mobile Header Content */}
        <div className="md:hidden flex items-center gap-3 mb-6 pb-4 border-b border-slate-200">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">Career Path</h1>
            <p className="text-sm text-slate-600">Chef Learning Journey</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Career Header */}
                    <CareerHeader
                      careerName={CHEF_CAREER_DATA.name}
                      description={CHEF_CAREER_DATA.description}
                      matchPercentage={CHEF_CAREER_DATA.matchPercentage}
                      category={CHEF_CAREER_DATA.category}
                      imageUrl={CHEF_CAREER_DATA.image}
                      onBack={handleBack}
                    />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="lg:col-span-3 space-y-8">
              <CareerTabs activeTab={activeTab} onTabChange={setActiveTab} />

              {activeTab === "Learning Path" && (
                <div className="space-y-8">
                  <LearningJourney gradeLevels={LEARNING_JOURNEY} />
                  <SkillTracker skills={SKILLS} />
                </div>
              )}


              {activeTab === "My Learning Journey" && (
                <div className="space-y-6 sm:space-y-8 bg-slate-200">
                  <div className="bg-slate-100 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg space-y-8">
                    <CourseProgressJourney milestones={PROGRESS_MILESTONES} />
                    <CurriculumTracker items={CURRICULUM_ITEMS} />  
                    {/* <AssignmentsProjects assignments={ASSIGNMENTS} onViewAssignment={handleAssignmentClick} /> */}
                  </div>
                </div>
              )}

              
            </div>

            <div className="lg:col-span-1">
              <div className="bg-slate-100 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 lg:sticky lg:top-16">
                <CareerSidebarCard />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}