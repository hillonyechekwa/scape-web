import { GraduationCap, Calculator, FlaskConical, Code, Globe } from "lucide-react"
import type { Subject } from "../../../../lib/student-overview-data"

interface LearningJourneyCardProps {
  subjects: Subject[]
  overallProgress: number
}

const iconMap: { [key: string]: any } = {
  calculator: Calculator,
  "flask-conical": FlaskConical,
  code: Code,
  globe: Globe,
}

export function LearningJourneyCard({ subjects, overallProgress }: LearningJourneyCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-teal-600" />
          <h3 className="font-bold text-gray-900">Learning Journey</h3>
        </div>
        <span className="text-xs font-bold text-gray-600 bg-white px-2 py-1 rounded border border-gray-200">
          Term 2
        </span>
      </div>
      <div className="p-5">
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Overall Progress</p>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-teal-600 h-2.5 rounded-full" style={{ width: `${overallProgress}%` }}></div>
          </div>
          <p className="text-right text-xs font-bold text-teal-600 mt-1">{overallProgress}%</p>
        </div>
        <div className="flex flex-col gap-3">
          {subjects.map((subject, index) => {
            const Icon = iconMap[subject.icon] || Calculator
            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded ${subject.bgColor} ${subject.textColor} flex items-center justify-center`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{subject.name}</p>
                    <p className="text-xs text-gray-600">Grade {subject.grade}</p>
                  </div>
                </div>
                <span
                  className={`px-2 py-1 ${
                    subject.status === "passing" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  } text-xs font-bold rounded`}
                >
                  {subject.status === "passing" ? "Passing" : "At Risk"}
                </span>
              </div>
            )
          })}
        </div>
        <button className="w-full mt-4 py-2 text-sm text-teal-600 font-bold hover:bg-teal-50 rounded transition-colors">
          View Full Report Card
        </button>
      </div>
    </div>
  )
}
