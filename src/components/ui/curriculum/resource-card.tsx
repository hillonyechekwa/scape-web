"use client"

import { useState } from "react"
import { FileText, File, Presentation, HelpCircle } from 'lucide-react'
import { QuizModal } from "@/src/components/ui/curriculum/quiz-modal"

interface ResourceCardProps {
  type: "notes" | "pdf" | "presentation" | "quiz"
  title: string
}

function getResourceIcon(type: ResourceCardProps["type"]) {
  switch (type) {
    case "notes":
      return <FileText className="w-5 h-5 text-yellow-500" />
    case "pdf":
      return <File className="w-5 h-5 text-red-500" />
    case "presentation":
      return <Presentation className="w-5 h-5 text-green-500" />
    case "quiz":
      return <HelpCircle className="w-5 h-5 text-purple-500" />
  }
}

function getResourceBg(type: ResourceCardProps["type"]) {
  switch (type) {
    case "notes":
      return "bg-yellow-50"
    case "pdf":
      return "bg-red-50"
    case "presentation":
      return "bg-green-50"
    case "quiz":
      return "bg-purple-50"
  }
}

export function ResourceCard({ type, title }: ResourceCardProps) {
  const [isQuizOpen, setIsQuizOpen] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    if (type === "quiz") {
      e.preventDefault()
      setIsQuizOpen(true)
    }
  }

  return (
    <>
      <a
        href="#"
        onClick={handleClick}
        className={`flex items-center gap-3 rounded-lg p-3 transition-colors cursor-pointer ${getResourceBg(type)} hover:opacity-80`}
      >
        <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/50">
          {getResourceIcon(type)}
        </div>
        <span className="text-sm font-bold text-gray-900">{title}</span>
      </a>

      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        quizTitle={title}
      />
    </>
  )
}
