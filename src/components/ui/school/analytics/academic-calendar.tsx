"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CalendarEvent {
  date: number
  type: "exam" | "holiday" | "event" | "normal"
  title?: string
  color?: string
}

interface AcademicCalendarProps {
  events: CalendarEvent[]
}

export function AcademicCalendar({ events }: AcademicCalendarProps) {
  const [currentMonth] = useState("October 2023")

  const getEventForDate = (date: number) => {
    return events.find((event) => event.date === date)
  }

  const getDayClass = (date: number) => {
    const event = getEventForDate(date)
    if (!event) return "p-2 md:p-3 rounded-xl text-foreground text-sm hover:bg-muted cursor-pointer"

    const colorMap: Record<string, string> = {
      "#21a193": "bg-teal-50 text-[#21a193] border border-teal-200",
      "#284e8c": "bg-blue-50 text-[#284e8c] border border-blue-200",
      "#4F46E5": "bg-indigo-50 text-indigo-600 border border-indigo-200",
    }

    return `p-2 md:p-3 rounded-xl font-bold text-sm relative group cursor-pointer ${colorMap[event.color || ""]}`
  }

  const daysInMonth = [
    { date: 25, month: "prev" },
    { date: 26, month: "prev" },
    { date: 27, month: "prev" },
    { date: 28, month: "prev" },
    { date: 29, month: "prev" },
    { date: 30, month: "prev" },
    ...Array.from({ length: 31 }, (_, i) => ({ date: i + 1, month: "current" })),
    ...Array.from({ length: 5 }, (_, i) => ({ date: i + 1, month: "next" })),
  ]

  return (
    <div className="bg-card rounded-3xl p-6 shadow-lg border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-bold text-foreground">Academic Calendar</h3>
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-foreground self-center">{currentMonth}</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-muted transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-3 text-xs font-medium">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#21a193]"></span>Exams
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#284e8c]"></span>Holidays
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#4F46E5]"></span>Events
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 md:gap-4 text-center">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
          <div key={day} className="text-xs font-bold text-muted-foreground uppercase py-2">
            {day}
          </div>
        ))}

        {daysInMonth.map((day, index) => {
          const event = getEventForDate(day.date)
          const isOutOfMonth = day.month !== "current"

          return (
            <div
              key={index}
              className={
                isOutOfMonth ? "p-2 md:p-3 rounded-xl text-muted-foreground/30 text-sm" : getDayClass(day.date)
              }
            >
              {day.date}
              {event?.title && (
                <>
                  <div
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ backgroundColor: event.color }}
                  ></div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max bg-slate-800 text-white text-xs p-2 rounded shadow-lg hidden group-hover:block z-50">
                    {event.title}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
