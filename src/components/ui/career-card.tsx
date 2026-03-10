"use client"

interface CareerCardProps {
  icon: string
  title: string
  description: string
  gradient: string
  buttonText?: string
  onClick?: () => void
}

export function CareerCard({ icon, title, description, gradient, buttonText = "Explore", onClick }: CareerCardProps) {
  return (
    <div
      className={`${gradient} bg-slate-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{icon}</div>
        <div className="w-12 h-12 bg-slate-100/20 rounded-full flex items-center justify-center">
          <span className="text-xl">→</span>
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/90 text-sm mb-4 line-clamp-2">{description}</p>
      <button className="bg-white text-gray-800 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors">
        {buttonText}
      </button>
    </div>
  )
}
