"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, MessageSquare } from "lucide-react"

const mockReviews = [
  {
    id: 1,
    from: "Jane Smith",
    rating: 5,
    comment: "Excellent seller, very professional",
    date: "2024-01-05",
    transaction: "TXN-2024-003",
  },
  {
    id: 2,
    from: "Michael Chen",
    rating: 4,
    comment: "Good communication, quick transaction",
    date: "2024-01-02",
    transaction: "TXN-2024-002",
  },
]

export default function ReviewsPage() {
  const averageRating =
    mockReviews.length > 0 ? (mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length).toFixed(1) : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-poppins text-3xl font-bold text-foreground">Reviews</h1>
        <p className="text-muted-foreground">Your reputation and transaction feedback</p>
      </div>

      {/* Rating Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Your Rating</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="text-4xl font-bold">{averageRating}</div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${i < Math.round(Number.parseFloat(averageRating as string)) ? "fill-primary text-primary" : "text-muted-foreground"}`}
                />
              ))}
            </div>
            <div className="text-sm text-muted-foreground">Based on {mockReviews.length} reviews</div>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Recent Reviews
          </CardTitle>
          <CardDescription>Feedback from your transaction partners</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockReviews.map((review) => (
            <div key={review.id} className="border-b border-border pb-4 last:border-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-medium">{review.from}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < review.rating ? "fill-primary text-primary" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm">{review.comment}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
