interface Activity {
  icon: string
  title: string
  time: string
  color: "blue" | "purple"
}

const activities: Activity[] = [
  {
    icon: "",
    title: "Reminder: Attending Physics Group Meeting.",
    time: "1:00 PM",
    color: "blue",
  },
  {
    icon: "",
    title: "Reminder: Art Supplies Collection.",
    time: "10:30 AM",
    color: "blue",
  },
  {
    icon: "",
    title: "You got Award for 1st place student",
    time: "10:30 AM",
    color: "purple",
  },
]

export function ActivityList() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
        <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">View All</button>
      </div>

      {/* Today section */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Today</p>
        <div className="space-y-3">
          {activities.slice(0, 1).map((activity, index) => (
            <div key={index} className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${
                  activity.color === "blue" ? "bg-blue-100" : "bg-purple-100"
                }`}
              >
                {activity.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 leading-snug">{activity.title}</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Yesterday section */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Yesterday</p>
        <div className="space-y-3">
          {activities.slice(1).map((activity, index) => (
            <div key={index} className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${
                  activity.color === "blue" ? "bg-blue-100" : "bg-purple-100"
                }`}
              >
                {activity.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 leading-snug">{activity.title}</p>
              </div>
              <span className="text-xs text-gray-400 flex-shrink-0">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
