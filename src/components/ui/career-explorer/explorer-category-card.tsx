"use client"

import type { LucideIcon } from "lucide-react"

interface ExplorerCategoryCardProps {
  icon: LucideIcon
  title: string
  description: string
  isPrimary?: boolean
  iconColor?: string
}

export function ExplorerCategoryCard({
  icon: Icon,
  title,
  description,
  isPrimary = false,
  iconColor = "text-blue-600",
}: ExplorerCategoryCardProps) {
  return (
    <div
      className={`p-6 rounded-2xl flex items-center gap-4 shadow-lg transition-transform hover:scale-105 cursor-pointer ${
        isPrimary ? "bg-blue-600 text-white shadow-blue-600/20" : "bg-white border border-slate-200"
      }`}
    >
      <Icon size={40} className={isPrimary ? "text-white" : iconColor} />
      <div>
        <h2 className="font-bold text-xl">{title}</h2>
        <p className={`text-sm ${isPrimary ? "opacity-80" : "text-slate-600"}`}>{description}</p>
      </div>
    </div>
  )
}
