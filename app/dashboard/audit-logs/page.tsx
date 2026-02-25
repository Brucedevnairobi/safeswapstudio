"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { LogIn, LogOut, Edit, Lock, AlertTriangle } from "lucide-react"

const mockLogs = [
  { id: 1, action: "login", detail: "Logged in from Chrome/Windows", timestamp: "2024-01-15 14:32", type: "auth" },
  {
    id: 2,
    action: "transaction_created",
    detail: "Created transaction TXN-2024-009",
    timestamp: "2024-01-15 13:15",
    type: "transaction",
  },
  {
    id: 3,
    action: "withdrawal",
    detail: "Withdrew KSh 50,000 to M-Pesa",
    timestamp: "2024-01-15 12:00",
    type: "payment",
  },
  {
    id: 4,
    action: "kyc_update",
    detail: "Submitted KYC verification documents",
    timestamp: "2024-01-14 10:30",
    type: "security",
  },
  {
    id: 5,
    action: "2fa_enabled",
    detail: "Enabled two-factor authentication",
    timestamp: "2024-01-14 09:15",
    type: "security",
  },
]

function getActionIcon(action: string) {
  switch (action) {
    case "login":
      return <LogIn className="h-4 w-4" />
    case "logout":
      return <LogOut className="h-4 w-4" />
    case "kyc_update":
    case "2fa_enabled":
      return <Lock className="h-4 w-4" />
    case "transaction_created":
      return <Edit className="h-4 w-4" />
    default:
      return <AlertTriangle className="h-4 w-4" />
  }
}

export default function AuditLogsPage() {
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-poppins text-3xl font-bold text-foreground">Audit Logs</h1>
        <p className="text-muted-foreground">Complete activity history for security and compliance</p>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <Input
          placeholder="Search logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1"
        />
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Activities</SelectItem>
            <SelectItem value="auth">Authentication</SelectItem>
            <SelectItem value="transaction">Transactions</SelectItem>
            <SelectItem value="security">Security</SelectItem>
            <SelectItem value="payment">Payments</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Log</CardTitle>
          <CardDescription>All account activities and security events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {mockLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="mt-1 text-muted-foreground">{getActionIcon(log.action)}</div>
                <div className="flex-1">
                  <p className="font-medium capitalize">{log.action.replace(/_/g, " ")}</p>
                  <p className="text-sm text-muted-foreground">{log.detail}</p>
                  <p className="text-xs text-muted-foreground mt-1">{log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
