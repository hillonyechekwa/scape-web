import { GraduationCap, Calendar, Mail, Phone, Edit3 } from "lucide-react"

export function   WelcomeCard() {
  return (
    <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-4 flex items-center gap-4">
      {/* Avatar */}
      <div className="relative">
        <div className="w-32 h-32 rounded-full bg-white overflow-hidden">
          <img src="/aderonke.jpg" alt="Ade Ronke" className="w-full h-full object-cover" />
        
        </div>
      </div>

      {/* User Info */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-2xl font-bold text-gray-800">Welcome, Ade Ronke</h2>
          <button className="p-1 hover:bg-white/50 rounded">
            <Edit3 className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-4 max-w-md">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-gray-600" />
            <span className="font-medium text-gray-700">Grade 12</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-600" />
            <span className="font-medium text-gray-700">November, 25 2009</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-gray-600" />
            <span className="font-medium text-gray-700">Aderonke@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gray-600" />
            <span className="font-medium text-gray-700">+28 1234 5678</span>
          </div>
        </div>
      </div>
    </div>
  )
}