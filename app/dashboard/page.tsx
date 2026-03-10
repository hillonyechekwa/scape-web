"use client"

import { useState } from "react"
import { Sidebar } from "@/src/components/ui/sidebar"
import { DashboardHeader } from "@/src/components/ui/dashboard/dashboard-header"
import { HeroBanner } from "@/src/components/ui/dashboard/hero-banner"
import { DashboardStatsGrid } from "@/src/components/ui/dashboard/dashboard-stats-grid"
import { RecommendedCareerPaths } from "@/src/components/ui/dashboard/recommended-career-paths"
import { ProfileCard } from "@/src/components/ui/profile/profile-card"
import { GradesChart } from "@/src/components/ui/dashboard/grades-chart"
import { AchievementsGrid } from "@/src/components/ui/dashboard/achievements-card"
import { useDemoData } from "@/src/hooks/useDemoData" 
import ProtectedRoute from "@/src/components/ProtectedRoute"
import { UniversalSearch } from "@/src/components/ui/universal-search"
import { NotesEditorModal } from "@/src/components/ui/curriculum/notes-editor-modal"

export default function Dashboard() {
  const { user, goals, achievements, weeklyProgress, academicPerformance, careerPaths } = useDemoData()

  const [isNotesEditorOpen, setIsNotesEditorOpen] = useState(false)
   const handleNotesClick = () => {
    setIsNotesEditorOpen(true)
  }

  const handleSearch = (query: string) => {
    console.log("Universal search for:", query)
  }

  return (
    <ProtectedRoute>
    <div className="flex min-h-screen bg-slate-200">
      {/* Sidebar - Self-contained */}
      <Sidebar />

          {/* Universal Search Component */}
      <UniversalSearch onSearch={handleSearch} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto w-full transition-all duration-300 ease-in-out">
        {/* Mobile Header with Menu Button */}
        <div className="md:hidden flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
          <div className="flex-1">
            <h1 className="text-lg font-bold text-slate-900">Dashboard</h1>
            <p className="text-sm text-slate-600">Welcome back, {user.name}</p>
          </div>
        </div>

        {/* Desktop Dashboard Header */}
        <div className="hidden md:block">
          <DashboardHeader userName={user.name} userImage={user.avatarUrl} />
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6 md:space-y-8">
              {/* Hero Banner */}
              <div className="overflow-x-auto">
                <HeroBanner />
              </div>

              {/* Stats Grid - Updated with real data */}
              <div className="overflow-x-auto">
                <DashboardStatsGrid 
                  totalPoints={user.totalPoints}
                  tasksCompleted={user.tasksCompleted}
                  streakDays={user.streakDays}
                  level={user.level}
                />
              </div>

              {/* Recommended Career Paths - Updated with real data */}
              <div className="overflow-x-auto">
                <RecommendedCareerPaths careerPaths={careerPaths} />
              </div>
            </div>

            {/* Right Column - Sidebar Content */}
            <div className="lg:col-span-1 space-y-4 sm:space-y-6 md:space-y-8">
              {/* Profile Card - Updated with real data */}
              <div className="overflow-x-auto">
                <ProfileCard 
                  user={user}
                  goals={goals}
                />
              </div>

              {/* Grades Chart - Updated with real data */}
              <div className="overflow-x-auto">
                <GradesChart academicPerformance={academicPerformance} />
              </div>

              {/* Achievements Grid - Updated with real data */}
              <div className="overflow-x-auto">
                <AchievementsGrid achievements={achievements} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  )
}