// src/app/test-integration/page.tsx
'use client';

import { useDemoData } from '@/src/hooks/useDemoData';

export default function TestIntegration() {
  const { 
    user, 
    goals, 
    achievements, 
    careers, 
    updateGoalProgress,
    addGoal 
  } = useDemoData();

  return (
    <div className="p-8">
      <h1>Data Integration Test</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2>User: {user.name}</h2>
          <p>Points: {user.totalPoints}</p>
        </div>
        
        <div>
          <h2>Goals ({goals.length})</h2>
          {goals.map(goal => (
            <div key={goal.id}>
              {goal.title} - {goal.progress}%
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}