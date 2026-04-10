"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  AlertTriangle,
  Flag,
  Shield,
  Loader2,
  CheckCircle2,
  XCircle,
  DollarSign,
  FileWarning,
  UserX,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const reportReasons = [
  {
    id: "fraud",
    label: "Fraud",
    description: "Suspected fraudulent activity or scam",
    icon: AlertTriangle,
    color: "text-red-500 bg-red-500/10 border-red-500/20"
  },
  {
    id: "non_payment",
    label: "Non-Payment",
    description: "Payment not received as agreed",
    icon: DollarSign,
    color: "text-orange-500 bg-orange-500/10 border-orange-500/20"
  },
  {
    id: "misconduct",
    label: "Misconduct",
    description: "Unprofessional behavior or harassment",
    icon: UserX,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20"
  },
  {
    id: "incomplete_work",
    label: "Incomplete Work",
    description: "Work not delivered as specified",
    icon: FileWarning,
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20"
  },
  {
    id: "payment_dispute",
    label: "Payment Dispute",
    description: "Disagreement over payment terms",
    icon: AlertCircle,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20"
  }
]

interface ReportDialogProps {
  projectId?: string
  projectName?: string
  reportedParty?: string
  userType: "client" | "professional"
  trigger?: React.ReactNode
}

export function ReportDialog({
  projectId,
  projectName,
  reportedParty,
  userType,
  trigger
}: ReportDialogProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null)
  const [details, setDetails] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast.error("Please select a reason for your report")
      return
    }
    if (!details.trim() || details.length < 20) {
      toast.error("Please provide more details (at least 20 characters)")
      return
    }

    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    toast.success("Report submitted successfully", {
      description: "Our team will review your report within 24-48 hours."
    })

    // Reset after a delay
    setTimeout(() => {
      setIsOpen(false)
      setIsSubmitted(false)
      setSelectedReason(null)
      setDetails("")
    }, 2000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
            <Flag className="h-4 w-4 mr-2" />
            Report Issue
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flag className="h-5 w-5 text-destructive" />
            Report Issue
          </DialogTitle>
          <DialogDescription>
            {projectName 
              ? `Report a problem with "${projectName}"`
              : "Submit a report for review by our team"
            }
          </DialogDescription>
        </DialogHeader>

        {isSubmitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="py-8 text-center"
          >
            <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Report Submitted</h3>
            <p className="text-muted-foreground text-sm">
              Thank you for your report. Our team will review it and get back to you within 24-48 hours.
            </p>
          </motion.div>
        ) : (
          <div className="space-y-6 py-4">
            {/* Info Banner */}
            <div className="p-4 rounded-xl bg-info/10 border border-info/20">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-info mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-info">Your report is confidential</p>
                  <p className="text-muted-foreground">
                    All reports are reviewed by our trust & safety team. We take every report seriously.
                  </p>
                </div>
              </div>
            </div>

            {/* Reason Selection */}
            <div>
              <label className="text-sm font-medium mb-3 block">
                Select a reason for your report
              </label>
              <div className="grid gap-2">
                {reportReasons.map((reason) => (
                  <motion.button
                    key={reason.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedReason(reason.id)}
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-xl border text-left transition-all",
                      selectedReason === reason.id
                        ? reason.color + " border-2"
                        : "border-border hover:border-muted-foreground/30"
                    )}
                  >
                    <div className={cn(
                      "p-2 rounded-lg",
                      selectedReason === reason.id ? reason.color : "bg-muted"
                    )}>
                      <reason.icon className={cn(
                        "h-4 w-4",
                        selectedReason === reason.id ? "" : "text-muted-foreground"
                      )} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{reason.label}</p>
                      <p className="text-xs text-muted-foreground">{reason.description}</p>
                    </div>
                    {selectedReason === reason.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <CheckCircle2 className="h-5 w-5 text-current" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Provide additional details
              </label>
              <Textarea
                placeholder="Please describe the issue in detail. Include any relevant dates, amounts, or communications..."
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={4}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {details.length}/500 characters (minimum 20)
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-destructive hover:bg-destructive/90"
                onClick={handleSubmit}
                disabled={isSubmitting || !selectedReason || details.length < 20}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Flag className="h-4 w-4 mr-2" />
                    Submit Report
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
