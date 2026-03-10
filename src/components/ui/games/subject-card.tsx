'use client';

import { useState } from 'react';
import { Subject } from '@/lib/games-data';
import * as Icons from 'lucide-react';
import GameSelectionModal from './subject-game-modal';

type IconName = keyof typeof Icons;

interface SubjectCardProps {
  subject: Subject;
}

export default function SubjectCard({ subject }: SubjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const Icon = Icons[subject.icon as IconName] as any;

  return (
    <div
      className={`${subject.gradient} rounded-3xl p-8 text-white relative overflow-hidden flex flex-col shadow-xl ${subject.shadowColor} h-64`}
    >
      <div className="absolute right-0 bottom-0 opacity-10 text-white pointer-events-none -mr-4 -mb-4">
        <Icon className="w-40 h-40" strokeWidth={1} />
      </div>

      <div className="relative z-10 flex-1">
        <h3 className="font-bold mb-3 leading-tight text-xl whitespace-pre-line">
          {subject.title}
        </h3>
        <p className="text-white/80 text-sm max-w-xs">{subject.description}</p>
      </div>

      <button 
        onClick={() => setIsModalOpen(true)}
        className="relative z-10 bg-teal-600 py-3 rounded-2xl font-bold text-sm self-start hover:bg-teal-500 transition-colors tracking-wide px-6"
      >
        PLAY GAME
      </button>

      <GameSelectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        subjectTitle={subject.title}
        subjectId={subject.id}
      />
    </div>
  );
}