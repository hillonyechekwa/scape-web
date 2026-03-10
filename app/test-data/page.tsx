'use client';

import { useDemoData } from '@/src/hooks/useDemoData';
import { Goal } from '@/src/types';
import { demoData } from '@/src/data/demo-data';

export default function TestDataPage() {
  const { 
    user = {}, 
    goals = [], 
    achievements = [], 
    careers = [], 
    assessments = [],
    updateGoalProgress,
    addGoal,
    unlockAchievement
  } = useDemoData();

  const handleProgressUpdate = (goalId: string, currentProgress: number) => {
    if (typeof currentProgress !== 'number') return;
    
    const newProgress = Math.min(100, currentProgress + 10);
    updateGoalProgress?.(goalId, newProgress);
  };

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Data Model Test Page</h1>
      
      {/* User Data Test */}
      <section className="mb-8 bg-black p-4 border rounded-lg">
        <h2 className="text-xl text-gray-100 font-semibold mb-4">👤 User Data</h2>
        <pre className="bg-black text-gray-100 p-4 rounded text-sm overflow-auto">
          {JSON.stringify(user, null, 2)}
        </pre>
      </section>

      {/* Goals Data Test */}
      <section className="mb-8 p-4 bg-black border rounded-lg">
        <h2 className="text-xl text-gray-100 font-semibold mb-4">🎯 Goals ({goals.length})</h2>
        <div className="space-y-2">
          {goals.map((goal: Goal) => (
            <div key={goal.id} className="flex items-center gap-4 p-2 bg-black rounded">
              <span>{goal.title}</span>
              <span className="text-blue-600">{goal.progress}%</span>
              <button 
                onClick={() => handleProgressUpdate(goal.id, goal.progress)}
                className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
              >
                +10%
              </button>
            </div>
          ))}
        </div>

        <button 
          onClick={() =>
  addGoal({
    userId: demoData.user._id as string,
    title: "Test Goal from Demo Data",
    description: "A test goal added to verify demo data models",
    category: "personal",
      progress: 50,
      status: "active",
    icon: "Star",
    color: "text-purple-600",
  })
}
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded"
        >
          Add Test Goal
        </button>
      </section>

      {/* Achievements Test */}
      <section className="mb-8 p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-4">🏆 Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map(achievement => (
            <div 
              key={achievement.id || achievement.title} 
              className={`p-4 rounded-lg border ${
                achievement.unlocked ? 'bg-black border-green-200' : 'bg-black'
              }`}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-medium">{achievement.title}</h3>
                <span className={`px-2 py-1 rounded text-xs ${
                  achievement.unlocked ? 'bg-green-500 text-white' : 'bg-gray-300'
                }`}>
                  {achievement.unlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
              {!achievement.unlocked && (
                <button 
                  onClick={() => unlockAchievement(achievement.id)}
                  className="mt-2 px-3 py-1 bg-blue-500 text-white rounded text-sm"
                >
                  Unlock
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Careers Test */}
      <section className="mb-8 p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-4">💼 Careers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {careers.map(career => (
            <div key={career.id || career.title} className="p-4 border rounded-lg">
              <h3 className="font-semibold">{career.title}</h3>
              <p className="text-sm text-gray-600">{career.description}</p>
              <div className="mt-2">
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {career.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-blue-50 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">{goals.length}</div>
          <div className="text-sm text-blue-800">Goals</div>
        </div>
        <div className="p-4 bg-green-50 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">
            {achievements.filter(a => a.unlocked).length}
          </div>
          <div className="text-sm text-green-800">Unlocked</div>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg text-center">
          <div className="text-2xl font-bold text-purple-600">{careers.length}</div>
          <div className="text-sm text-purple-800">Careers</div>
        </div>
        <div className="p-4 bg-orange-50 rounded-lg text-center">
          <div className="text-2xl font-bold text-orange-600">{assessments.length}</div>
          <div className="text-sm text-orange-800">Assessments</div>
        </div>
      </section>
    </main>
  );
}
