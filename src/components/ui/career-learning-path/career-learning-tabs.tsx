"use client"

interface CareerTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = ["Learning Path", , "My Learning Journey", "Industry Insights", "Certifications" , "Career Map"]

export function CareerTabs({ activeTab, onTabChange }: CareerTabsProps) {
  return (
    <div className="border-b border-white bg-white">
      <nav aria-label="Tabs" className="flex flex-wrap -mb-px bg-white">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`whitespace-nowrap py-4 px-1 border-b-2 bg-white font-medium text-sm sm:px-4 transition-colors ${
              activeTab === tab
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  )
}
