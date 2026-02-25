"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Star } from "lucide-react"

interface ReviewFormProps {
  transactionId: string
  counterpartyName: string
}

export function ReviewForm({ transactionId, counterpartyName }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState("")

  const categories = [
    { name: "Professionalism", value: "professionalism" },
    { name: "Communication", value: "communication" },
    { name: "Item Accuracy", value: "accuracy" },
  ]

  const [ratings, setRatings] = useState<Record<string, number>>({
    professionalism: 0,
    communication: 0,
    accuracy: 0,
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave a Review</CardTitle>
        <CardDescription>Share your experience with {counterpartyName}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {categories.map((category) => (
          <div key={category.value} className="space-y-2">
            <Label>{category.name}</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRatings({ ...ratings, [category.value]: star })}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform hover:scale-110"
                  aria-label={`Rate ${category.name} ${star} star${star !== 1 ? 's' : ''}`}
                  title={`${star} star${star !== 1 ? 's' : ''}`}
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= (hoverRating || ratings[category.value])
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="space-y-2">
          <Label htmlFor="comment">Additional Comments</Label>
          <Textarea
            id="comment"
            placeholder="Share your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
          />
        </div>

        <Button className="w-full">Submit Review</Button>
      </CardContent>
    </Card>
  )
}
