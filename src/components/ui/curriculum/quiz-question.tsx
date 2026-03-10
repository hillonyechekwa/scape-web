interface QuizQuestionProps {
  number: number
  total: number
  question: string
  isVisible: boolean
}

export function QuizQuestion({ number, total, question, isVisible }: QuizQuestionProps) {
  return (
    <div
      className={`transition-all duration-300 ${
        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
    >
      <div className="mb-2 text-sm font-semibold text-gray-500">
        Question {number} of {total}
      </div>
      <h2 className="text-2xl font-bold text-gray-900">{question}</h2>
    </div>
  )
}
