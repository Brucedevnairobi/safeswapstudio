"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MilestoneTimeline } from "@/components/milestone-timeline"

export default function DisputeDetailPage({ params }: { params: { id: string } }) {
  const milestones = [
    {
      title: "Dispute Filed",
      description: "User submitted dispute claim",
      status: "completed" as const,
      date: "Jan 10, 2024",
    },
    { title: "Evidence Review", description: "Reviewing submitted evidence", status: "pending" as const },
    { title: "Mediation", description: "Mediator assigned", status: "pending" as const },
    { title: "Resolution", description: "Awaiting final decision", status: "pending" as const },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-poppins text-3xl font-bold text-foreground">Dispute #{params.id}</h1>
          <p className="text-muted-foreground">Item Not Received</p>
        </div>
        <Badge variant="destructive">Open</Badge>
      </div>

      <MilestoneTimeline milestones={milestones} />

      <Card>
        <CardHeader>
          <CardTitle>Dispute Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Claimant</p>
              <p className="font-medium">John Doe</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Respondent</p>
              <p className="font-medium">Jane Smith</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Amount</p>
              <p className="font-medium">KSh 185,000</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Filed Date</p>
              <p className="font-medium">Jan 10, 2024</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Evidence Submitted</CardTitle>
          <CardDescription>Files and documentation from the claimant</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm">✓ receipt.pdf</p>
            <p className="text-sm">✓ communication_log.pdf</p>
            <p className="text-sm">✓ photo_of_package.jpg</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button>Approve Claim</Button>
        <Button variant="outline">Reject Claim</Button>
        <Button variant="outline">Request More Info</Button>
      </div>
    </div>
  )
}
