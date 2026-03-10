"use client"

import { useState } from "react"
import { Sidebar } from "@/src/components/ui/sidebar"
import { NotificationsHeader } from "@/src/components/ui/notifications/notifications-header"
import { NotificationsFilter } from "@/src/components/ui/notifications/notifications-filter"
import { NotificationsList } from "@/src/components/ui/notifications/notifications-list"
import { UniversalSearch } from "@/src/components/ui/universal-search"
import { defaultNotifications, type Notification } from "@/src/lib/notifications-data"

type NotificationType = "all" | "success" | "warning" | "info" | "system"

export default function NotificationsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications)
  const [activeFilter, setActiveFilter] = useState<NotificationType>("all")

  const filteredNotifications =
    activeFilter === "all" ? notifications : notifications.filter((n) => n.type === activeFilter)

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const handleActionClick = (notification: Notification) => {
    if (notification.action) {
      notification.action.onClick()
    }
  }

   const handleSearch = (query: string) => {
    console.log("Universal search for:", query)
  }

  return (
    <div className="flex min-h-screen bg-slate-200">
          {/* Sidebar - Self-contained */}
          <Sidebar />
    
              {/* Universal Search Component */}
          <UniversalSearch onSearch={handleSearch} />
    
          {/* Main Content */}
          <main className="flex-1 lg:ml-64 p-3 sm:p-4 md:p-6 lg:p-8 overflow-y-auto w-full transition-all duration-300 ease-in-out">
            {/* Mobile Header with Menu Button */}
            <div className="md:hidden flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
              <div className="flex-1">
                <h1 className="text-lg font-bold text-slate-900">Notifications</h1>
              </div>
            </div>
      {/* Main Content - Offset by sidebar width */}
      {/* <main className="flex-1 overflow-y-auto pt-6 pb-6"> */}
        <div className="md:ml-0 ml-0 px-6 max-w-4xl mx-auto">
          {/* Header */}
          <NotificationsHeader unreadCount={unreadCount} onMarkAllAsRead={handleMarkAllAsRead} />

          {/* Filter Section */}
          <div className="my-6">
            <NotificationsFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          </div>

          {/* Notifications List */}
          <div className="mt-6">
            <NotificationsList
              notifications={filteredNotifications}
              onMarkAsRead={handleMarkAsRead}
              onActionClick={handleActionClick}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
