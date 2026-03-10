'use client';

import { Award, Star, Zap, Heart, Lock } from 'lucide-react';
import { achievementsData } from '@/lib/games-data';

const iconMap: Record<string, any> = {
  Award,
  Star,
  Zap,
  Heart,
  Lock,
};

export function AchievementsSection() {
  return (
    <section>
      <h3 className="text-2xl font-bold mb-6 text-slate-800">Recent Achievements</h3>
      <div className="bg-white p-8 rounded-4xl shadow-sm overflow-x-auto">
        <div className="flex items-center gap-8 min-w-max">
          {achievementsData.map((achievement) => {
            const Icon = iconMap[achievement.icon];
            return (
              <div key={achievement.id} className={`flex flex-col items-center gap-3 ${achievement.locked ? 'opacity-40' : ''}`}>
                <div className={`w-20 h-20 ${achievement.color} rounded-3xl flex items-center justify-center shadow-inner`}>
                  <Icon className="h-8 w-8" />
                </div>
                <span className="text-sm font-bold">{achievement.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
