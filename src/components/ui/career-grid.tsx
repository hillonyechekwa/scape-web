"use client"

import { CareerCard } from "@/src/components/ui/career-card"

interface Career {
  id: string
  icon: string
  title: string
  description: string
  gradient: string
}

interface CareerGridProps {
  careers: Career[]
  onCareerClick?: (career: Career) => void
}

export function CareerGrid({ careers, onCareerClick }: CareerGridProps) {
  return (
    <div className="bg-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {careers.map((career) => (
        <CareerCard
          key={career.id}
          icon={career.icon}
          title={career.title}
          description={career.description}
          gradient={career.gradient}
          onClick={() => onCareerClick?.(career)}
        />
      ))}
    </div>
  )
}
