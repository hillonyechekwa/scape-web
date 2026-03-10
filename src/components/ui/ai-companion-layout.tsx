import type * as React from "react"

interface AICompanionLayoutProps {
  header: React.ReactNode
  chatSection: React.ReactNode
  contentSection?: React.ReactNode
}

export function AICompanionLayout({ header, chatSection, contentSection }: AICompanionLayoutProps) {
  return (
    <div className="flex flex-col h-screen bg-blue-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      {/* {header} */}

      {/* Main Content */}
      <main className="flex-grow flex gap-6 overflow-hidden mt-6">
        {/* Chat Section - 40% width */}
        <div className="w-[40%] bg-white rounded-2xl p-6 flex flex-col shadow-sm">
          {chatSection}
        </div>

        {/* Content Section - 60% width */}
        <div className="w-[60%] bg-blue-50 rounded-2xl flex items-center justify-center">
          {contentSection || (
            <div className="text-center text-gray-500">
              <p className="text-lg font-semibold">Select a topic to explore</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}