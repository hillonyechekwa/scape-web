export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

export const SPACE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the smallest planet in our solar system?",
    options: ["Venus", "Mercury", "Mars", "Earth"],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "How long does it take for Earth to orbit the Sun?",
    options: ["365 days", "180 days", "90 days", "500 days"],
    correctAnswer: 0,
  },
  {
    id: 3,
    question: "What is the name of Earth's natural satellite?",
    options: ["Sun", "Moon", "Star", "Comet"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "What is the approximate distance from Earth to the Sun?",
    options: ["93 million miles", "50 million miles", "150 million miles", "10 million miles"],
    correctAnswer: 0,
  },
]
