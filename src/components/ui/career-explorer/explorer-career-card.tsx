"use client"

import type { LucideIcon } from "lucide-react"

interface ExplorerCareerCardProps {
  icon: LucideIcon
  title: string
  description: string
  iconBgColor: string
  iconColor: string
}

export function ExplorerCareerCard({
  icon: Icon,
  title,
  description,
  iconBgColor,
  iconColor,
}: ExplorerCareerCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center text-gray-700 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className={`w-20 h-20 rounded-xl ${iconBgColor} flex items-center justify-center mb-4`}>
        <Icon size={40} className={iconColor} />
      </div>
      <h4 className="font-bold text-lg text-gray-700 mb-1">{title}</h4>
      <p className="text-slate-600 text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}
