"use client"

import { CheckCircle2, Clock, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Milestone {
  title: string
  description: string
  status: "completed" | "pending" | "failed"
  date?: string
}

interface MilestoneTimelineProps {
  milestones: Milestone[]
}

export function MilestoneTimeline({ milestones }: MilestoneTimelineProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-6 w-6 text-green-600" />
      case "pending":
        return <Clock className="h-6 w-6 text-yellow-600" />
      case "failed":
        return <AlertCircle className="h-6 w-6 text-red-600" />
      default:
        return <Clock className="h-6 w-6 text-gray-400" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {milestones.map((milestone, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                {getStatusIcon(milestone.status)}
                {index < milestones.length - 1 && <div className="w-1 h-12 bg-border my-2" />}
              </div>
              <div className="pb-4 flex-1">
                <p className="font-medium">{milestone.title}</p>
                <p className="text-sm text-muted-foreground">{milestone.description}</p>
                {milestone.date && <p className="text-xs text-muted-foreground mt-1">{milestone.date}</p>}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
