"use client"

import { User } from "lucide-react"
import Link from "next/link"
import { Button } from "../button"

export function SettingsHeader() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-white">
      <div className="flex items-center gap-3">
        
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" className="hidden sm:inline-flex bg-transparent">
          Help
        </Button>
        <div className="w-10 h-10 bg-indigo-100 rounded-full border-2 border-indigo-300 flex items-center justify-center">
          <User className="w-5 h-5 text-indigo-600" />
        </div>
      </div>
    </header>
  )
}
