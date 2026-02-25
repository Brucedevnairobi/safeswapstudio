"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, AlertCircle, CheckCircle2 } from "lucide-react"

interface PaymentFormProps {
  totalAmount: number
  itemAmount: number
  fee: number
  onSuccess?: () => void
}

export default function PaymentForm({ totalAmount, itemAmount, fee, onSuccess }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [cardDetails, setCardDetails] = useState({ cardNumber: "", expiryDate: "", cvv: "" })
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setPaymentStatus("processing")

    // Simulate payment processing
    setTimeout(() => {
      setPaymentStatus("success")
      setIsProcessing(false)
      if (onSuccess) onSuccess()
    }, 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Details</CardTitle>
        <CardDescription>Complete your transaction securely</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Payment Method Selection */}
        <div className="space-y-3">
          <Label>Payment Method</Label>
          <Select value={paymentMethod} onValueChange={setPaymentMethod}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="card">Debit/Credit Card</SelectItem>
              <SelectItem value="mpesa">M-Pesa</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Amount Summary */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Item Amount:</span>
            <span className="font-medium">KSh {itemAmount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Safeswap Fee (2%):</span>
            <span className="font-medium">KSh {fee.toLocaleString()}</span>
          </div>
          <div className="border-t border-primary/20 pt-2 flex justify-between">
            <span className="font-semibold">Total:</span>
            <span className="font-bold text-primary">KSh {totalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Card Payment Form */}
        {paymentMethod === "card" && (
          <form onSubmit={handlePaymentSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={cardDetails.cardNumber}
                onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                disabled={isProcessing}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={cardDetails.expiryDate}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
                  disabled={isProcessing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  type="password"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                  disabled={isProcessing}
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isProcessing}>
              {isProcessing ? "Processing..." : `Pay KSh ${totalAmount.toLocaleString()}`}
            </Button>
          </form>
        )}

        {/* M-Pesa Payment Info */}
        {paymentMethod === "mpesa" && (
          <form onSubmit={handlePaymentSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">M-Pesa Phone Number</Label>
              <Input
                id="phone"
                placeholder="+254712345678"
                value={cardDetails.cardNumber}
                onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                disabled={isProcessing}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isProcessing}>
              {isProcessing ? "Processing..." : `Complete M-Pesa Payment`}
            </Button>
          </form>
        )}

        {/* Payment Status Messages */}
        {paymentStatus === "success" && (
          <div className="flex gap-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-sm text-green-700">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>Payment successful! Transaction has been created.</span>
          </div>
        )}

        {paymentStatus === "error" && (
          <div className="flex gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-700">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>Payment failed. Please try again.</span>
          </div>
        )}

        {/* Security Badge */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <CreditCard className="h-4 w-4" />
          <span>Secure payment processing by Stripe</span>
        </div>
      </CardContent>
    </Card>
  )
}
