interface Subject {
  name: string
  progress: number
}

const subjects: Subject[] = [
  { name: "Biology", progress: 85 },
  { name: "Chemistry", progress: 70 },
]

export function SubjectGradeCard() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Grade by Subject</h3>
        <div className="flex gap-2">
          <select className="text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-300">
            <option>Weekly</option>
            <option>Monthly</option>
          </select>
          <select className="text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-300">
            <option>Grade 3</option>
            <option>Grade 4</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {subjects.map((subject) => (
          <div key={subject.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{subject.name}</span>
              <span className="text-sm font-medium text-gray-500">{subject.progress}%</span>
            </div>
            <div className="h-3 bg-purple-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-400 rounded-full transition-all duration-300"
                style={{ width: `${subject.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
