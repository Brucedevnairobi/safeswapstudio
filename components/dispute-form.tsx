"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload } from "lucide-react"

export function DisputeForm() {
  const [reason, setReason] = useState("")
  const [description, setDescription] = useState("")
  const [evidence, setEvidence] = useState<string[]>([])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setEvidence([...evidence, ...Array.from(e.target.files).map((f) => f.name)])
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>File a Dispute</CardTitle>
        <CardDescription>Report an issue with your transaction</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Dispute Reason</Label>
          <Select value={reason} onValueChange={setReason}>
            <SelectTrigger>
              <SelectValue placeholder="Select reason" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="item-not-received">Item Not Received</SelectItem>
              <SelectItem value="item-not-as-described">Item Not as Described</SelectItem>
              <SelectItem value="damaged">Item Damaged</SelectItem>
              <SelectItem value="payment-issue">Payment Issue</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Provide details about the issue..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label>Upload Evidence</Label>
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <Input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              id="evidence"
              accept="image/*,.pdf,.doc,.docx"
            />
            <Label htmlFor="evidence" className="cursor-pointer">
              <span className="text-sm font-medium text-primary hover:underline">Click to upload</span>
              {" or drag and drop"}
            </Label>
          </div>
          {evidence.length > 0 && (
            <div className="space-y-2">
              {evidence.map((file, idx) => (
                <div key={idx} className="text-sm text-muted-foreground">
                  ✓ {file}
                </div>
              ))}
            </div>
          )}
        </div>

        <Button className="w-full">Submit Dispute</Button>
      </CardContent>
    </Card>
  )
}
