"use client"

import type { LucideIcon } from "lucide-react"

interface CareerPathItemProps {
  icon: LucideIcon
  title: string
  percentage: number
  iconBgColor: string
  iconColor: string
  barColor: string
}

export function CareerPathItem({
  icon: Icon,
  title,
  percentage,
  iconBgColor,
  iconColor,
  barColor,
}: CareerPathItemProps) {
  return (
    <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-4">
      <div className={`${iconBgColor} p-3 rounded-lg`}>
        <Icon className={`${iconColor} w-6 h-6`} />
      </div>
      <div className="flex-grow">
        <p className="font-semibold text-slate-900">{title}</p>
        <div className="w-full bg-slate-200 rounded-full h-2 mt-1">
          <div
            className={`${barColor} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
      <p className="text-sm font-semibold text-slate-500">{percentage}%</p>
    </div>
  )
}
