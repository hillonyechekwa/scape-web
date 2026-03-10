import { Brain } from "lucide-react"
import { Skill } from "../../../../lib/student-overview-data"

interface SkillsCardProps {
  skills: Skill[]
}

export function SkillsCard({ skills }: SkillsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 flex items-center gap-2 bg-gray-50">
        <Brain className="w-5 h-5 text-teal-600" />
        <h3 className="font-bold text-gray-900">Skills</h3>
      </div>
      <div className="p-5">
        <div className="space-y-3">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-gray-900">{skill.name}</span>
                <span className="text-gray-600">{skill.level}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-teal-600 h-1.5 rounded-full" style={{ width: `${skill.progress}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
