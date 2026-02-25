"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BarChart3, AlertTriangle } from "lucide-react"

const mockDisputes = [
  { id: "DIS-001", status: "pending", priority: "high", created: "2024-01-10" },
  { id: "DIS-002", status: "in-review", priority: "medium", created: "2024-01-08" },
]

const mockTransactions = [
  { id: "TXN-2024-001", status: "completed", volume: "KSh 185,000" },
  { id: "TXN-2024-002", status: "flagged", volume: "KSh 950,000" },
]

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-poppins text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage platform operations and disputes</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">856</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Disputes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Disputes Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Pending Disputes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockDisputes.map((dispute) => (
              <div key={dispute.id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <p className="font-medium">{dispute.id}</p>
                  <p className="text-sm text-muted-foreground">Created: {dispute.created}</p>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant={
                      dispute.priority === "high"
                        ? "destructive"
                        : dispute.priority === "medium"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {dispute.priority}
                  </Badge>
                  <Button size="sm">Review</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Flagged Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Flagged Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTransactions
              .filter((t) => t.status === "flagged")
              .map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <p className="font-medium">{transaction.id}</p>
                    <p className="text-sm text-muted-foreground">{transaction.volume}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Investigate
                  </Button>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
