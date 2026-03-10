"use client"

import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import { Button } from "@/src/components/ui/button"
import { SPACE_QUIZ_QUESTIONS } from "@/src/lib/quiz-data"
import { QuizQuestion } from "./quiz-question"
import { QuizAnswerOption } from "./quiz-answer"
import { QuizCompletionAlert } from "./quiz-alert"

interface QuizModalProps {
  isOpen: boolean
  onClose: () => void
  quizTitle: string
}

export function QuizModal({ isOpen, onClose, quizTitle }: QuizModalProps) {
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [showCompletion, setShowCompletion] = useState(false)
  const [answers, setAnswers] = useState<number[]>([])

  const currentQuestion = SPACE_QUIZ_QUESTIONS[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === SPACE_QUIZ_QUESTIONS.length - 1

  const handleAnswerClick = (optionIndex: number) => {
    if (isAnswered) return

    setSelectedAnswer(optionIndex)
    setIsAnswered(true)
    setAnswers([...answers, optionIndex])

    // Auto-advance after 1 second
    setTimeout(() => {
      if (isLastQuestion) {
        setShowCompletion(true)
        setTimeout(() => {
          router.push("/curriculum")
        }, 2000)
      } else {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setSelectedAnswer(null)
        setIsAnswered(false)
      }
    }, 1000)
  }

  const handleCompleteQuiz = () => {
    setShowCompletion(true)
    setTimeout(() => {
      router.push("/curriculum")
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}>
        <div
          className={`bg-white rounded-xl shadow-xl w-full max-w-2xl transition-all duration-300 animate-fade-in-scale ${
            isOpen ? "scale-100" : "scale-95"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{quizTitle}</h2>
              <p className="text-sm text-gray-500 mt-1">
                {currentQuestionIndex + 1} / {SPACE_QUIZ_QUESTIONS.length}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="h-1 bg-gray-200">
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{
                width: `${((currentQuestionIndex + 1) / SPACE_QUIZ_QUESTIONS.length) * 100}%`,
              }}
            />
          </div>

          {/* Content */}
          <div className="p-8">
            <QuizQuestion
              number={currentQuestionIndex + 1}
              total={SPACE_QUIZ_QUESTIONS.length}
              question={currentQuestion.question}
              isVisible={true}
            />

            {/* Answer Options */}
            <div className="mt-8 space-y-3">
              {currentQuestion.options.map((option, index) => (
                <QuizAnswerOption
                  key={index}
                  text={option}
                  isSelected={selectedAnswer === index}
                  isAnswered={isAnswered}
                  isCorrect={index === currentQuestion.correctAnswer}
                  onClick={() => handleAnswerClick(index)}
                />
              ))}
            </div>
          </div>

          {/* Footer */}
          {isLastQuestion && isAnswered && (
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="text-gray-600"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCompleteQuiz}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Complete Quiz
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Completion Alert */}
      <QuizCompletionAlert isVisible={showCompletion} />
    </>
  )
}
