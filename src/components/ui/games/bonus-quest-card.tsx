'use client';

import { Rocket, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BonusQuestCard() {
  return (
    <div className="relative overflow-hidden rounded-[40px] p-8 text-white shadow-2xl 
    bg-gradient-to-br from-purple-600 via-indigo-600 to-fuchsia-600">

      {/* Background glow effects */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-400/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-300/30 rounded-full blur-2xl" />

      {/* Floating sparkles */}
      <Sparkles className="absolute top-6 right-6 w-6 h-6 text-white/60 animate-pulse" />
      <Sparkles className="absolute bottom-10 left-8 w-4 h-4 text-white/40 animate-bounce" />

      {/* Content */}
      <div className="relative z-10">

        {/* Header badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-extrabold tracking-wider mb-4">
          🚀 LIMITED BONUS QUEST
        </div>

        <h4 className="text-3xl font-extrabold mb-3 tracking-tight drop-shadow-lg">
          Galactic Mission
        </h4>

        <p className="text-purple-100 text-sm leading-relaxed mb-6 max-w-md">
          Complete <span className="font-bold text-white">3 science games</span> 
          and unlock the exclusive <span className="font-bold text-yellow-300">Galactic Badge</span>.
        </p>

        {/* Reward highlight */}
        <div className="bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 mb-6 flex items-center justify-between">
          <span className="text-sm font-semibold">Reward</span>
          <span className="text-yellow-300 font-extrabold">🏅 Galactic Badge</span>
        </div>

        <Button className="w-full py-4 bg-teal-600 text-slate-900 rounded-3xl font-extrabold shadow-xl 
        hover:bg-teal-300 hover:scale-105 active:scale-95 transition-all duration-200">
          TAKE THE CHALLENGE
        </Button>
      </div>

      {/* Rocket Decoration */}
      <div className="absolute -right-6 -bottom-6 opacity-20 group-hover:opacity-30 transition-opacity">
        <Rocket className="h-40 w-40 rotate-12" />
      </div>

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/40 opacity-0 hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}
