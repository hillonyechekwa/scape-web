"use client"

import React from "react"
import { WeeklyProgressHeader } from "@/src/components/ui/goals/weekly-progress-header"
import { ProgressStats } from "@/src/components/ui/goals/progress-stats"
import { WeeklyGoalsSection } from "@/src/components/ui/goals/weekly-goals-section"
import { CareerSpotlight } from "@/src/components/ui/goals/career-spotlight"
import { Sidebar } from "@/src/components/ui/sidebar"
import ProtectedRoute from "@/src/components/ProtectedRoute"

export default function WeeklyProgress() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar (self-contained) */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
          <button
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
            onClick={() => document.dispatchEvent(new CustomEvent("toggle-sidebar"))}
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
          <div className="flex-1">
            <h1 className="text-lg font-bold text-slate-900">Weekly Progress</h1>
            <p className="text-sm text-slate-600">Track your weekly achievements</p>
          </div>
        </div>

        {/* Page Content */}
        <div className="max-w-6xl mx-auto">
          {/* Desktop Header */}
          <div className="hidden md:block mb-6">
            <WeeklyProgressHeader />
          </div>

          {/* Progress Stats */}
          <div className="mb-6 sm:mb-8 overflow-x-auto">
            <ProgressStats />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
            {/* Weekly Goals - Main Content */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6 md:space-y-8">
              <WeeklyGoalsSection />
            </div>

            {/* Career Spotlight - Sidebar */}
            <aside className="lg:col-span-1">
              <CareerSpotlight />
            </aside>
          </div>
        </div>
      </main>
    </div>
    </ProtectedRoute>
  )
}
