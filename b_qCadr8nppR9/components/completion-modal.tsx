"use client"

import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Star, Download, Share2, PartyPopper, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import confetti from "canvas-confetti"

interface CompletionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  type: "client" | "professional"
  projectName: string
  amount: number
  recipientName: string
}

export function CompletionModal({
  open,
  onOpenChange,
  type,
  projectName,
  amount,
  recipientName
}: CompletionModalProps) {
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState("")
  const [hasReviewed, setHasReviewed] = useState(false)

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
  }

  const handleSubmitReview = () => {
    setHasReviewed(true)
    triggerConfetti()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <AnimatePresence mode="wait">
          {!hasReviewed ? (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6 py-4"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle2 className="h-10 w-10 text-success" />
                </motion.div>
                <DialogTitle className="text-xl">
                  {type === "client" ? "Payment Successful!" : "Project Completed!"}
                </DialogTitle>
                <DialogDescription className="mt-2">
                  {type === "client" 
                    ? `Thank you for trusting our platform. Your payment of $${amount.toLocaleString()} has been released.`
                    : `Congratulations! You have successfully completed "${projectName}".`
                  }
                </DialogDescription>
              </div>

              <div className="glass-subtle rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">
                  {type === "client" ? "Professional" : "Client"}
                </p>
                <p className="font-semibold">{recipientName}</p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-center">Rate your experience</p>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setRating(star)}
                      className="p-1"
                    >
                      <Star 
                        className={`h-8 w-8 transition-colors ${
                          star <= rating 
                            ? "fill-warning text-warning" 
                            : "text-muted-foreground/30"
                        }`}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Write a review (optional)</label>
                <Textarea
                  placeholder="Share your experience..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  rows={3}
                />
              </div>

              <Button 
                className="w-full" 
                onClick={handleSubmitReview}
                disabled={rating === 0}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Submit Review
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1 }}
                className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
              >
                <PartyPopper className="h-10 w-10 text-primary" />
              </motion.div>

              <div>
                <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                <p className="text-muted-foreground">
                  {type === "client" 
                    ? "Thank you for trusting our platform. We look forward to serving you again."
                    : "Congratulations on successful completion. Keep up the great work!"
                  }
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Receipt
                </Button>
                <Button variant="outline" className="flex-1">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>

              <Button className="w-full" onClick={() => onOpenChange(false)}>
                Continue
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
