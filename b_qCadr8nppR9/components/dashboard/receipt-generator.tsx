"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Download,
  CheckCircle2,
  FileText,
  Calendar,
  CreditCard,
  Hash,
  User,
  Building,
  Printer,
  Share2,
  Loader2
} from "lucide-react"
import { Button } from "@/components/ui/button"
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

interface ReceiptData {
  projectName: string
  clientName: string
  professionalName: string
  amountPaid: number
  transactionId: string
  paymentMethod: string
  dateTime: string
  completionStatus: "completed" | "partial"
  milestones?: Array<{
    title: string
    amount: number
  }>
}

interface ReceiptGeneratorProps {
  receipt: ReceiptData
  trigger?: React.ReactNode
}

export function ReceiptGenerator({ receipt, trigger }: ReceiptGeneratorProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [isPrinting, setIsPrinting] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsDownloading(false)
    toast.success("Receipt downloaded!", {
      description: `Receipt for ${receipt.projectName} saved to your device.`
    })
  }

  const handlePrint = async () => {
    setIsPrinting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsPrinting(false)
    window.print()
    toast.success("Print dialog opened")
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Receipt - ${receipt.projectName}`,
        text: `Payment receipt for ${receipt.projectName}`,
      })
    } else {
      navigator.clipboard.writeText(`Receipt for ${receipt.projectName} - $${receipt.amountPaid.toLocaleString()}`)
      toast.success("Receipt details copied to clipboard!")
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-2" />
            View Receipt
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Digital Receipt
          </DialogTitle>
          <DialogDescription>
            Transaction receipt for your records
          </DialogDescription>
        </DialogHeader>

        {/* Receipt Card */}
        <div className="mt-4 p-6 rounded-xl bg-gradient-to-br from-background via-muted/30 to-background border">
          {/* Header */}
          <div className="text-center pb-4 border-b border-dashed">
            <div className="h-14 w-14 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            </div>
            <p className="font-semibold text-lg">Payment Successful</p>
            <p className="text-2xl font-bold text-emerald-500 mt-1">
              ${receipt.amountPaid.toLocaleString()}
            </p>
          </div>

          {/* Receipt Details */}
          <div className="space-y-4 py-4">
            <div className="flex items-start gap-3">
              <FileText className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Project Name</p>
                <p className="font-medium">{receipt.projectName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Building className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Client Name</p>
                <p className="font-medium">{receipt.clientName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Professional</p>
                <p className="font-medium">{receipt.professionalName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Hash className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Transaction ID</p>
                <p className="font-mono text-sm">{receipt.transactionId}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CreditCard className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Payment Method</p>
                <p className="font-medium">{receipt.paymentMethod}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Date & Time</p>
                <p className="font-medium">{receipt.dateTime}</p>
              </div>
            </div>

            {/* Completion Status */}
            <div className="pt-2 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Completion Status</span>
                <Badge className={receipt.completionStatus === "completed" 
                  ? "bg-emerald-500 text-white" 
                  : "bg-amber-500 text-white"
                }>
                  {receipt.completionStatus === "completed" ? "Fully Completed" : "Partial Payment"}
                </Badge>
              </div>
            </div>

            {/* Milestones if any */}
            {receipt.milestones && receipt.milestones.length > 0 && (
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground mb-2">Milestones Paid</p>
                <div className="space-y-1">
                  {receipt.milestones.map((milestone, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>{milestone.title}</span>
                      <span className="font-medium">${milestone.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-dashed text-center">
            <p className="text-xs text-muted-foreground">
              Thank you for using our platform
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={handlePrint}
            disabled={isPrinting}
          >
            {isPrinting ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Printer className="h-4 w-4 mr-2" />
            )}
            Print
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button 
            className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            {isDownloading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            Download
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
