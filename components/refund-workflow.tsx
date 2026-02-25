"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, CheckCircle2 } from "lucide-react"

interface RefundWorkflowProps {
  transactionId: string
  amount: number
}

export function RefundWorkflow({ transactionId, amount }: RefundWorkflowProps) {
  const [status, setStatus] = useState<"idle" | "submitted" | "approved" | "rejected">("idle")
  const [reason, setReason] = useState("")

  const handleSubmitRequest = () => {
    if (reason.trim()) {
      setStatus("submitted")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Refund Request</CardTitle>
        <CardDescription>Request a refund for transaction {transactionId}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Amount Info */}
        <div className="bg-primary/5 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Refund Amount</p>
          <p className="text-2xl font-bold">KSh {amount.toLocaleString()}</p>
        </div>

        {/* Status-based content */}
        {status === "idle" && (
          <>
            <div className="space-y-2">
              <label className="text-sm font-medium">Reason for Refund</label>
              <Textarea
                placeholder="Explain why you're requesting a refund..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={4}
              />
            </div>
            <Button onClick={handleSubmitRequest} disabled={!reason.trim()} className="w-full">
              Submit Refund Request
            </Button>
          </>
        )}

        {status === "submitted" && (
          <div className="space-y-4">
            <div className="flex gap-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-yellow-900">Refund Request Submitted</p>
                <p className="text-yellow-700">Our team will review your request within 24-48 hours.</p>
              </div>
            </div>
            <div className="space-y-2 p-3 bg-muted rounded-lg">
              <p className="text-sm font-medium">Request ID: RFD-2024-001</p>
              <p className="text-xs text-muted-foreground">Status: Under Review</p>
            </div>
          </div>
        )}

        {status === "approved" && (
          <div className="flex gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
            <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-green-900">Refund Approved</p>
              <p className="text-green-700">Your refund of KSh {amount.toLocaleString()} has been processed.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
