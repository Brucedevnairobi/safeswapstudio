"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Toggle } from "@/components/ui/toggle"
import { Shield } from "lucide-react"

export function TwoFactorAuth() {
  const [enabled, setEnabled] = useState(false)
  const [method, setMethod] = useState("sms")

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Two-Factor Authentication
          </div>
          <Badge variant={enabled ? "default" : "secondary"}>{enabled ? "Enabled" : "Disabled"}</Badge>
        </CardTitle>
        <CardDescription>Add an extra layer of security to your account</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div>
            <p className="font-medium">Enable Two-Factor Authentication</p>
            <p className="text-sm text-muted-foreground">Protect your account with 2FA</p>
          </div>
          <Toggle pressed={enabled} onPressedChange={setEnabled} />
        </div>

        {enabled && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Authentication Method</label>
              <Select value={method} onValueChange={setMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sms">SMS (Text Message)</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="authenticator">Authenticator App</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {method === "authenticator" && (
              <div className="p-4 bg-primary/5 rounded-lg space-y-3">
                <p className="text-sm">Scan this QR code with your authenticator app:</p>
                <div className="bg-white p-4 rounded border border-border w-fit">
                  <div className="w-32 h-32 bg-gray-200 flex items-center justify-center text-xs text-gray-500">
                    QR Code
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Use apps like Google Authenticator, Authy, or Microsoft Authenticator
                </p>
              </div>
            )}

            <Button className="w-full">Verify and Enable 2FA</Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
