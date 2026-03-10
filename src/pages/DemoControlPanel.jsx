"use client";

import { useDemoData } from "@/hooks/useDemoData";

export default function DemoControlPanel() {
  const { user, student, refreshData, resetData, goals, achievements, refreshUserProgress } =
    useDemoData();

    const completedGoals = goals.filter(g => g.status === 'completed').length
    const unlockedAchievements = achievements.filter(a => a.unlocked).length

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold">Demo Data Manager</h2>
        <div className="space-x-2">
          <button
            onClick={refreshData}
            className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Regenerate Everything
          </button>
          <button
            onClick={resetData}
            className="px-3 py-1 border rounded hover:bg-gray-50"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Shows the currently generated "Active" user */}
        <div className="p-3 bg-gray-50 rounded">
          <p className="text-xs text-gray-500 uppercase font-bold">User</p>
          <p className="font-medium">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-600">{user.role}</p>
          <p className="text-sm text-gray-600">{user.gender}</p>
          <p className="text-sm text-gray-600">{user.grade}</p>
        </div>

        {/* Shows the currently generated "Active students */}
        <div className="p-3 bg-gray-50 rounded">
          <p className="text-xs text-gray-500 uppercase font-bold">Student</p>
          <p className="font-medium">
            {student.firstName} {student.lastName}
          </p>
          <p className="text-sm text-gray-600">{student.email}</p>
          <p className="text-sm text-gray-600">{student.gender}</p>
          <p className="text-sm text-gray-600">{student.classLevel}</p>
          
          <div className="p-5 bg-blue-50 rounded-lg border border-blue-100 flex flex-col justify-between">
          <div>
            <p className="text-xs text-blue-500 uppercase font-bold tracking-wider mb-2">
              Progress Tracking
            </p>
            <div className="flex gap-6 mb-4">
              <div>
                <p className="text-2xl font-bold text-blue-900">{goals.length}</p>
                <p className="text-xs text-blue-700">Total Goals ({completedGoals} done)</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900">{achievements.length}</p>
                <p className="text-xs text-blue-700">Badges ({unlockedAchievements} unlocked)</p>
              </div>
            </div>
        </div>
      </div>
    </div>
    <button 
      onClick={refreshUserProgress}
      className="w-full py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition"
    >
      Re-roll Progress Data
    </button>
        </div>
    </div>
  );
}
