import { Bell } from "lucide-react"

export function WeeklyProgressHeader() {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Your Weekly Progress</h1>
        <p className="text-slate-600 mt-1">Let's see how you did this week, champ!</p>
      </div>
      <div className="flex items-center gap-4 mt-4 sm:mt-0">
        <div className="relative">
          <Bell className="w-6 h-6 text-slate-600" />
          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-rose-500" />
        </div>
        <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center">
          <span className="text-lg font-bold text-slate-600">👤</span>
        </div>
      </div>
    </header>
  )
}
