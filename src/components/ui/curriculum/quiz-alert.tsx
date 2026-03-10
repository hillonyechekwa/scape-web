import { CheckCircle } from 'lucide-react'

interface QuizCompletionAlertProps {
  isVisible: boolean
}

export function QuizCompletionAlert({ isVisible }: QuizCompletionAlertProps) {
  if (!isVisible) return null

  return (
    <div
      className={`fixed top-4 right-4 bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg transition-all duration-500 animate-slide-in ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
    >
      <div className="flex items-center gap-3">
        <CheckCircle className="w-5 h-5 text-green-600" />
        <div>
          <p className="font-semibold text-green-900">Quiz Completed!</p>
          <p className="text-sm text-green-700">Your answers have been submitted successfully.</p>
        </div>
      </div>
    </div>
  )
}
