'use client';

import {subjectsgamecard} from '@/lib/games-data';
import SubjectCard from './subject-card';
import { ArrowRight } from 'lucide-react';

export default function SubjectsGrid() {
  return (
    <section>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Commercial Track Subjects</h2>
        <a href="#" className="text-purple-600 font-bold text-sm flex items-center gap-1 hover:underline">
          View All Pathway <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid gap-8 grid-cols-3">
        {subjectsgamecard.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
      </div>
    </section>
  );
}
