import { 
  BookOpen, 
  GraduationCap, 
  Users, 
  TrendingUp,
  Clock,
  CheckCircle,
  FileText,
  Target,
  LucideIcon 
} from "lucide-react"

interface StatCardProps {
  icon: string | LucideIcon
  value: string
  label: string
  color: "blue" | "purple" | "yellow" | "pink"
}

const colorClasses = {
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
  yellow: "bg-yellow-100 text-yellow-600",
  pink: "bg-pink-100 text-pink-600",
}

export function StatCard({ icon: Icon, value, label, color }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-2 flex items-center gap-2 shadow-sm">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
        <Icon size={24} />
      </div>
      < br/>
      <div>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  )
}