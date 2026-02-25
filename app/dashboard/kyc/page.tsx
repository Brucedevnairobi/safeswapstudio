"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, Upload } from "lucide-react"

export default function KYCPage() {
  const [verificationStatus, setVerificationStatus] = useState<"pending" | "verified" | "rejected">("pending")
  const [uploadedDocuments, setUploadedDocuments] = useState<string[]>([])

  const handleDocumentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setUploadedDocuments([...uploadedDocuments, e.target.files[0].name])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-poppins text-3xl font-bold text-foreground">KYC Verification</h1>
        <p className="text-muted-foreground">Complete your identity verification to unlock full platform features</p>
      </div>

      {/* Status Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            Verification Status
            {verificationStatus === "verified" && (
              <Badge variant="outline" className="bg-green-500/10">
                <CheckCircle2 className="h-4 w-4 mr-1" /> Verified
              </Badge>
            )}
            {verificationStatus === "pending" && (
              <Badge variant="outline" className="bg-yellow-500/10">
                <Clock className="h-4 w-4 mr-1" /> Pending
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {verificationStatus === "verified"
              ? "Your identity has been verified. You can now access all platform features."
              : "We're reviewing your documents. This typically takes 24-48 hours."}
          </p>
        </CardContent>
      </Card>

      {/* Document Upload Form */}
      <Card>
        <CardHeader>
          <CardTitle>Submit Documents</CardTitle>
          <CardDescription>Upload your identity documents for verification</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="id-document">Government ID</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <Input
                id="id-document"
                type="file"
                accept="image/*,.pdf"
                onChange={handleDocumentUpload}
                className="hidden"
              />
              <Label htmlFor="id-document" className="cursor-pointer">
                <span className="text-sm font-medium text-primary hover:underline">Click to upload</span>
                {" or drag and drop"}
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="selfie">Selfie with ID</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <Input id="selfie" type="file" accept="image/*" onChange={handleDocumentUpload} className="hidden" />
              <Label htmlFor="selfie" className="cursor-pointer">
                <span className="text-sm font-medium text-primary hover:underline">Click to upload</span>
                {" or drag and drop"}
              </Label>
            </div>
          </div>

          {uploadedDocuments.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium">Uploaded Files:</p>
              {uploadedDocuments.map((doc, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-primary/5 rounded">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">{doc}</span>
                </div>
              ))}
            </div>
          )}

          <Button className="w-full">Submit for Verification</Button>
        </CardContent>
      </Card>
    </div>
  )
}
