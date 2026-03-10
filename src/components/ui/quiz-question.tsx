"use client"

interface QuizQuestionProps {
  question: string
  options: string[]
  selectedOption: string | null
  onSelect: (option: string) => void
}

export function QuizQuestion({ question, options, selectedOption, onSelect }: QuizQuestionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">{question}</h2>
      <div className="space-y-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(option)}
            className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left font-medium ${
              selectedOption === option
                ? "border-purple-500 bg-purple-50 text-purple-700"
                : "border-gray-200 bg-white text-gray-700 hover:border-purple-300"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}
