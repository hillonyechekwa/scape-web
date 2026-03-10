import * as React from "react"
import { cn } from "@/src/lib/utils"

interface ChatMessagesContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

const ChatMessagesContainer = React.forwardRef<HTMLDivElement, ChatMessagesContainerProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("flex-grow overflow-y-auto pr-2 space-y-6", className)} {...props}>
      {children}
    </div>
  ),
)
ChatMessagesContainer.displayName = "ChatMessagesContainer"

export { ChatMessagesContainer }