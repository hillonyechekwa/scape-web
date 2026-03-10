"use client"

// import { Search } from "lucide-react"

interface CareerHeaderProps {
  onSearch?: (query: string) => void
}

export function CareerHeader({ onSearch }: CareerHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Career Paths</h1>
          <p className="text-gray-600">Explore exciting career opportunities and find your perfect match</p>
        </div>
        <div className="relative w-full md:w-64">
          {/* <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /> */}
          <input
            type="text"
            placeholder="Search careers..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  )
}
