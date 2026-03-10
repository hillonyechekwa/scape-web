interface QuizAnswerOptionProps {
  text: string
  isSelected: boolean
  isAnswered: boolean
  isCorrect: boolean
  onClick: () => void
}

export function QuizAnswerOption({
  text,
  isSelected,
  isAnswered,
  isCorrect,
  onClick,
}: QuizAnswerOptionProps) {
  let bgColor = "bg-white border-2 border-gray-200"
  let textColor = "text-gray-900"

  if (isAnswered) {
    if (isSelected) {
      bgColor = isCorrect
        ? "bg-green-50 border-2 border-green-500"
        : "bg-red-50 border-2 border-red-500"
      textColor = isCorrect ? "text-green-900" : "text-red-900"
    } else if (isCorrect) {
      bgColor = "bg-green-50 border-2 border-green-500"
      textColor = "text-green-900"
    }
  } else if (isSelected) {
    bgColor = "bg-blue-50 border-2 border-blue-500"
    textColor = "text-blue-900"
  }

  return (
    <button
      onClick={onClick}
      disabled={isAnswered}
      className={`w-full text-left p-4 rounded-lg transition-all ${bgColor} ${textColor} hover:shadow-md disabled:cursor-not-allowed font-medium`}
    >
      {text}
    </button>
  )
}
