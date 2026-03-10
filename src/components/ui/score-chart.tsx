"use client"

export function ScoreChart() {
  const dataPoints = [
    { x: 10, y: 55, label: "Apr 10" },
    { x: 20, y: 70, label: "Apr 11" },
    { x: 30, y: 45, label: "Apr 12" },
    { x: 40, y: 65, label: "Apr 13" },
    { x: 50, y: 85, label: "Apr 14" },
    { x: 60, y: 70, label: "Apr 15" },
    { x: 70, y: 90, label: "Apr 16" },
  ]

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Score Activity</h3>
        <select className="text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-300">
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      {/* Chart area */}
      <div className="relative h-64">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-400">
          <span>100</span>
          <span>75</span>
          <span>50</span>
          <span>25</span>
          <span>0</span>
        </div>

        {/* Chart container */}
        <div className="ml-8 mr-4 h-full relative">
          {/* Grid lines */}
          <div className="absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="border-t border-gray-100" />
            ))}
          </div>

          {/* Line chart with gradient fill */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#FDE047" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Area fill */}
            <path
              d={`M 0,${100 - dataPoints[0].y} ${dataPoints
                .map((p, i) => `L ${(i / (dataPoints.length - 1)) * 100},${100 - p.y}`)
                .join(" ")} L 100,100 L 0,100 Z`}
              fill="url(#chartGradient)"
              vectorEffect="non-scaling-stroke"
            />

            {/* Line */}
            <path
              d={`M 0,${100 - dataPoints[0].y} ${dataPoints
                .map((p, i) => `L ${(i / (dataPoints.length - 1)) * 100},${100 - p.y}`)
                .join(" ")}`}
              fill="none"
              stroke="#FDE047"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />

            {/* Dot at 70% mark */}
            <circle cx="60" cy={100 - 70} r="4" fill="#FDE047" stroke="white" strokeWidth="2" />
          </svg>

          {/* 70% label */}
          <div className="absolute right-8 top-[30%] bg-white px-2 py-1 rounded shadow-sm">
            <span className="text-sm font-bold text-gray-800">70 %</span>
          </div>
        </div>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-8 right-4 flex justify-between text-xs text-gray-400">
          {dataPoints.map((point) => (
            <span key={point.label}>{point.label}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
