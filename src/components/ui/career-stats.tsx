interface StatItem {
  icon: string
  value: string
  label: string
  color: string
}

interface CareerStatsProps {
  stats: StatItem[]
}

export function CareerStats({ stats }: CareerStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className={`${stat.color} rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
            </div>
            <div className="text-4xl">{stat.icon}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
