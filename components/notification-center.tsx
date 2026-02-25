"use client"

import { Bell } from "lucide-react"
import { useState } from "react"

interface Notification {
  id: string
  type: "transaction" | "dispute" | "review"
  title: string
  message: string
  time: string
  read: boolean
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "transaction",
    title: "Payment Received",
    message: "Payment for TXN-2024-001 has been received",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: "2",
    type: "review",
    title: "New Review",
    message: "Jane Smith left you a 5-star review",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "3",
    type: "dispute",
    title: "Dispute Update",
    message: "A mediator has reviewed your dispute",
    time: "1 day ago",
    read: true,
  },
]

export function NotificationCenter() {
  const [notifications, setNotifications] = useState(mockNotifications)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "transaction":
        return "bg-blue-500/10 text-blue-700"
      case "dispute":
        return "bg-red-500/10 text-red-700"
      case "review":
        return "bg-green-500/10 text-green-700"
      default:
        return "bg-gray-500/10 text-gray-700"
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          <span className="font-semibold">Notifications</span>
        </div>
        <span className="text-xs bg-primary text-white rounded-full px-2 py-1">
          {notifications.filter((n) => !n.read).length}
        </span>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`p-3 border-b last:border-0 cursor-pointer hover:bg-muted transition-colors ${!notification.read ? "bg-primary/5" : ""}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="font-medium text-sm">{notification.title}</p>
                <p className="text-xs text-muted-foreground">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(notification.type)}`}>
                {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
