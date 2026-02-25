"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DisputeForm } from "@/components/dispute-form"
import { AlertCircle } from "lucide-react"

const mockDisputes = [
  {
    id: "DIS-001",
    transaction: "TXN-2024-005",
    status: "open",
    reason: "Item Not Received",
    filed: "2024-01-10",
  },
]

export default function DisputesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-poppins text-3xl font-bold text-foreground">Disputes</h1>
        <p className="text-muted-foreground">Manage transaction disputes and claims</p>
      </div>

      {/* File New Dispute */}
      <DisputeForm />

      {/* Disputes List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Disputes</CardTitle>
          <CardDescription>View and manage your open disputes</CardDescription>
        </CardHeader>
        <CardContent>
          {mockDisputes.length === 0 ? (
            <div className="text-center py-8">
              <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No disputes filed</p>
            </div>
          ) : (
            <div className="space-y-4">
              {mockDisputes.map((dispute) => (
                <div key={dispute.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">{dispute.id}</p>
                    <p className="text-sm text-muted-foreground">{dispute.reason}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={dispute.status === "open" ? "destructive" : "secondary"}>
                      {dispute.status.charAt(0).toUpperCase() + dispute.status.slice(1)}
                    </Badge>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
