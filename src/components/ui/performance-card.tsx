"use client"

import { useState } from "react"

export function PerformanceCard() {
  const [gpa, setGpa] = useState(1)
  const maxGpa = 4.0
  const percentage = (gpa / maxGpa) * 100

  const gaugeRotation = (percentage / 100) * 180 - 90

  const incrementGpa = () => {
    setGpa((prev) => Math.min(prev + 0.1, maxGpa))
  }

  const decrementGpa = () => {
    setGpa((prev) => Math.max(prev - 0.1, 0))
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Performance</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      {/* Semi-circle gauge */}
      <div className="relative flex justify-center items-end h-48 mb-4">
        {/* Background arc */}
        <div className="absolute bottom-0 w-64 h-32 overflow-hidden">
          <div className="w-64 h-64 rounded-full border-[32px] border-gray-100 relative">
            <div
              className="absolute inset-0 rounded-full border-[40px] border-transparent transition-transform duration-500 ease-out"
              style={{
                borderTopColor: "#C4B5FD",
                borderLeftColor: "#C4B5FD",
                borderRightColor: "transparent",
                borderBottomColor: "transparent",
                transform: `rotate(${gaugeRotation}deg)`,
              }}
            />
          </div>
        </div>

        {/* Center text */}
        <div className="relative z-10 text-center mb-4">
          <p className="text-4xl font-bold text-gray-800">{gpa.toFixed(1)}</p>
          <p className="text-sm text-gray-500">of {maxGpa} max GPA</p>
          <p className="text-xs text-purple-500 font-semibold mt-1">{Math.round(percentage)}%</p>
        </div>
      </div>

      <p className="text-center text-sm text-gray-600 font-medium mb-4">1st Semester - 6st Semester</p>

      <div className="flex gap-2 justify-center">
        <button
          onClick={decrementGpa}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
        >
          − Decrease
        </button>
        <button
          onClick={incrementGpa}
          className="px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg font-medium transition-colors"
        >
          + Increase
        </button>
      </div>
    </div>
  )
}
