"use client"

import { useState } from "react"
import { Sidebar } from "@/src/components/ui/sidebar"
import { AICompanionLayout } from "@/src/components/ui/ai-companion-layout"
import { AICompanionHeader } from "@/src/components/ui/ai-companion-header"
import { ChatMessagesContainer } from "@/src/components/ui/chat-messages-container"
import { AIMessage } from "@/src/components/ui/ai-message"
import { UserMessage } from "@/src/components/ui/user-message"
import { ChatInput } from "@/src/components/ui/chat-input"
import ProtectedRoute from "@/src/components/ProtectedRoute"

interface Message {
  id: string
  type: "ai" | "user"
  content: string
}

const initialMessages: Message[] = [
  {
    id: "1",
    type: "ai",
    content:
      "Hello! I'm your career guide. I'm here to help you explore exciting jobs. What are you curious about today? Maybe you want to know what an astronaut does, or how to become a video game designer?",
  },
  {
    id: "2",
    type: "user",
    content: "I love drawing and building things with blocks. What kind of jobs are there for me?",
  },
  {
    id: "3",
    type: "ai",
    content:
      "That's awesome! It sounds like you have the makings of an Architect or a Civil Engineer. Both jobs involve designing and building amazing things, from skyscrapers to bridges!",
  },
]

export default function AICompanion() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)

  const handleSendMessage = (content: string) => {
    const newUserMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
    }

    setMessages((prev) => [...prev, newUserMessage])

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content:
          "That's a great question! Let me help you explore that career path. There are many exciting opportunities in that field!",
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 500)
  }

  const chatSection = (
    <>
      <ChatMessagesContainer>
        {messages.map((message) =>
          message.type === "ai" ? (
            <AIMessage key={message.id} content={message.content} />
          ) : (
            <UserMessage key={message.id} content={message.content} />
          ),
        )}
      </ChatMessagesContainer>
      <ChatInput onSend={handleSendMessage} />
    </>
  )

  return (
   <ProtectedRoute>
    <div className="flex min-h-screen bg-white">
     <div className="w-64 flex-shrink-0">
        <Sidebar />
      </div>
        <AICompanionLayout
          header={<AICompanionHeader userName="Ade Ronke" />}
          chatSection={chatSection}
          contentSection={
            <div className="text-center p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Career Details</h2>
              <p className="text-gray-600">Select a career from the chat to see detailed information here</p>
            </div>
          }
        />
      </div>
   </ProtectedRoute>
  )
}
