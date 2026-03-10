import React from 'react';
import { GamesHeader } from '../components/ui/games/games-header';
import { StatCards } from '../components/ui/games/stat-cards';
// import { GameCard } from '../components/ui/games/game-card';
import { AchievementsSection } from '../components/ui/games/achievements-section';
import { LeaderboardSection } from '../components/ui/games/leaderboard-section';
import { BonusQuestCard } from '../components/ui/games/bonus-quest-card';
import { subjectsgamecard } from '../lib/games-data';
import SubjectCard from '../components/ui/games/subject-card';
import ProtectedRoute from '../components/ProtectedRoute';
import { Sidebar } from '../components/ui/sidebar';
import { UniversalSearch } from '../components/ui/universal-search';
import {AIChatBox} from "../components/ui/ai-chat-box";

function GamesPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-slate-200">
        {/* Sidebar - Fixed to left (hidden on mobile, shown on desktop) */}
        <div className="hidden lg:block">
          <Sidebar />
          <UniversalSearch />
          <AIChatBox />
        </div>
        
        {/* Main Content - Takes remaining space */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8 space-y-6 lg:space-y-8 lg:ml-64">
          <GamesHeader />
          <StatCards />

          <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
            <div className="col-span-12 lg:col-span-8 space-y-6 lg:space-y-8">
              {/* Subjects Section with Subject Cards - 3x3 Grid */}
              <section>
                <div className="flex items-center justify-between mb-4 lg:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-800">Subjects</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {subjectsgamecard.slice(0, 21).map((subject) => (
                    <SubjectCard
                      key={subject.id}
                      subject={subject}
                    />
                  ))}
                </div>
              </section>

              {/* <AchievementsSection /> */}
            </div>

            {/* Right Sidebar - Full width on mobile, 4 columns on desktop */}
            <div className="col-span-12 lg:col-span-4 space-y-6 lg:space-y-8">
              <LeaderboardSection />
              {/* <BonusQuestCard /> */}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default GamesPage;