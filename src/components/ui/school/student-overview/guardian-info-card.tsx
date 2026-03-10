import { User, Phone, Mail, MapPin } from "lucide-react"

interface Guardian {
  name: string
  relationship: string
  phone: string
  email: string
  address: string
}

interface GuardianInfoCardProps {
  guardian: Guardian
}

export function GuardianInfoCard({ guardian }: GuardianInfoCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <div className="flex items-center gap-2 mb-4">
        <User className="w-5 h-5 text-teal-500" />
        <h3 className="font-bold text-gray-900 text-base">Guardian Information</h3>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-gray-500 mb-1">Name</p>
          <p className="text-sm font-bold text-gray-900">{guardian.name}</p>
          <p className="text-xs text-gray-500">({guardian.relationship})</p>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-1">Phone</p>
          <p className="text-sm text-gray-900 flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-gray-400" />
            {guardian.phone}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-1">Email</p>
          <p className="text-sm text-gray-900 flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-gray-400" />
            {guardian.email}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500 mb-1">Address</p>
          <p className="text-sm text-gray-900 flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
            <span>{guardian.address}</span>
          </p>
        </div>

        <a
          href={`mailto:${guardian.email}`}
          className="block w-full mt-4 px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white text-sm font-bold rounded-lg transition-colors text-center"
        >
          Contact Parent
        </a>
      </div>
    </div>
  )
}
