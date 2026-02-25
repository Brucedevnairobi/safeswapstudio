"use client"

import { use } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MilestoneTimeline } from "@/components/milestone-timeline"
import { ReviewForm } from "@/components/review-form"

export default function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const milestones = [
    {
      title: "Payment Received",
      description: "Buyer deposited funds",
      status: "completed" as const,
      date: "Jan 3, 2024",
    },
    {
      title: "Seller Shipping",
      description: "Seller has shipped the item",
      status: "completed" as const,
      date: "Jan 5, 2024",
    },
    { title: "Item Confirmed", description: "Buyer confirmed receipt", status: "pending" as const },
    { title: "Funds Released", description: "Funds released to seller", status: "pending" as const },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-poppins text-3xl font-bold text-foreground">Transaction {id}</h1>
          <p className="text-muted-foreground">MacBook Pro M3</p>
        </div>
        <Badge>In Progress</Badge>
      </div>

      <MilestoneTimeline milestones={milestones} />

      <Card>
        <CardHeader>
          <CardTitle>Transaction Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Buyer</p>
              <p className="font-medium">Jane Smith</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Seller</p>
              <p className="font-medium">Tech Store Ltd</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Item Amount</p>
              <p className="font-medium">KSh 185,000</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Fee (2%)</p>
              <p className="font-medium">KSh 3,700</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="font-bold text-lg">KSh 188,700</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <ReviewForm transactionId={id} counterpartyName="Jane Smith" />
    </div>
  )
}
