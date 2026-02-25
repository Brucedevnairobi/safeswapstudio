"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EmailVerification } from "@/components/email-verification"
import { TwoFactorAuth } from "@/components/two-factor-auth"
import { LogOut, Monitor } from "lucide-react"

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-poppins text-3xl font-bold text-foreground">Security Settings</h1>
        <p className="text-muted-foreground">Manage your account security and privacy</p>
      </div>

      <EmailVerification />
      <TwoFactorAuth />

      {/* Active Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" />
            Active Sessions
          </CardTitle>
          <CardDescription>Manage your active login sessions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium">Chrome on Windows</p>
              <p className="text-sm text-muted-foreground">Last active: 2 minutes ago</p>
            </div>
            <Badge variant="outline">Current</Badge>
          </div>
          <Button variant="outline" className="w-full gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Log Out All Other Sessions
          </Button>
        </CardContent>
      </Card>

      {/* Password Security */}
      <Card>
        <CardHeader>
          <CardTitle>Password</CardTitle>
          <CardDescription>Change your password regularly to keep your account secure</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline">Change Password</Button>
        </CardContent>
      </Card>
    </div>
  )
}
