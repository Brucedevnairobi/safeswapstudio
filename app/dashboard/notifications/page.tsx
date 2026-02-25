"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

const mockNotifications = [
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
]

export default function NotificationsPage() {
  const [filter, setFilter] = useState("all")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-poppins text-3xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on your transactions</p>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Notifications</SelectItem>
            <SelectItem value="transaction">Transactions</SelectItem>
            <SelectItem value="dispute">Disputes</SelectItem>
            <SelectItem value="review">Reviews</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {mockNotifications.map((notif) => (
              <div
                key={notif.id}
                className="flex items-start justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <p className="font-medium">{notif.title}</p>
                  <p className="text-sm text-muted-foreground">{notif.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">{notif.time}</p>
                </div>
                <Button variant="ghost" size="sm">
                  Mark as Read
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
