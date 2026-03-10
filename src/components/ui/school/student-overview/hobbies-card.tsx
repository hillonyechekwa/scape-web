import { Palette } from "lucide-react"

interface HobbiesCardProps {
  hobbies: string[]
}

export function HobbiesCard({ hobbies }: HobbiesCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-200 flex items-center gap-2 bg-gray-50">
        <Palette className="w-5 h-5 text-teal-600" />
        <h3 className="font-bold text-gray-900">Hobbies</h3>
      </div>
      <div className="p-5 flex flex-wrap gap-2">
        {hobbies.map((hobby, index) => (
          <span key={index} className="px-3 py-1 bg-gray-200 text-gray-900 text-sm font-medium rounded-full">
            {hobby}
          </span>
        ))}
      </div>
    </div>
  )
}
