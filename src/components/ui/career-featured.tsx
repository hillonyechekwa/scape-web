interface FeaturedCareer {
  id: string
  title: string
  company: string
  salary: string
  description: string
  tags: string[]
  image?: string
}

interface CareerFeaturedProps {
  careers: FeaturedCareer[]
}

export function CareerFeatured({ careers }: CareerFeaturedProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Opportunities</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {careers.map((career) => (
          <div
            key={career.id}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{career.title}</h3>
                <p className="text-gray-600 text-sm">{career.company}</p>
              </div>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                {career.salary}
              </span>
            </div>
            <p className="text-gray-700 mb-4">{career.description}</p>
            <div className="flex flex-wrap gap-2">
              {career.tags.map((tag, index) => (
                <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
