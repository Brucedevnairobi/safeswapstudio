"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Mail } from "lucide-react"

export function EmailVerification() {
  const [verificationSent, setVerificationSent] = useState(false)
  const [otp, setOtp] = useState("")
  const [verified, setVerified] = useState(false)

  const handleSendOTP = () => {
    setVerificationSent(true)
  }

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      setVerified(true)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Email Verification
          {verified && <Badge className="bg-green-500">Verified</Badge>}
        </CardTitle>
        <CardDescription>Verify your email address</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!verified ? (
          <>
            {!verificationSent ? (
              <>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input type="email" placeholder="your@email.com" defaultValue="bruce14simiyu@gmail.com" disabled />
                </div>
                <Button onClick={handleSendOTP} className="w-full gap-2">
                  <Mail className="h-4 w-4" />
                  Send Verification Code
                </Button>
              </>
            ) : (
              <>
                <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to your email</p>
                <div className="space-y-2">
                  <Label>Verification Code</Label>
                  <Input
                    placeholder="000000"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setVerificationSent(false)} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button onClick={handleVerifyOTP} disabled={otp.length !== 6} className="flex-1">
                    Verify
                  </Button>
                </div>
                <Button variant="ghost" className="w-full text-sm">
                  Resend Code
                </Button>
              </>
            )}
          </>
        ) : (
          <div className="flex gap-2 p-3 bg-green-500/10 rounded-lg">
            <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-green-900">Email verified successfully!</p>
              <p className="text-green-700">Your email address is now confirmed.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
