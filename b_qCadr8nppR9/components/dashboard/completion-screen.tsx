"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  PartyPopper,
  Sparkles,
  Star,
  Trophy,
  Heart,
  ArrowRight,
  Download,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import confetti from "canvas-confetti"
import { toast } from "sonner"

interface CompletionScreenProps {
  isOpen: boolean
  onClose: () => void
  userType: "client" | "professional"
  projectName: string
  professionalName?: string
  clientName?: string
  amount: number
  onDownloadReceipt?: () => void
  onViewProject?: () => void
}

export function CompletionScreen({
  isOpen,
  onClose,
  userType,
  projectName,
  professionalName,
  clientName,
  amount,
  onDownloadReceipt,
  onViewProject
}: CompletionScreenProps) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Trigger confetti
      const duration = 3 * 1000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval: ReturnType<typeof setInterval> = setInterval(function() {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        })
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        })
      }, 250)

      setShowContent(true)

      return () => clearInterval(interval)
    } else {
      setShowContent(false)
    }
  }, [isOpen])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-0 bg-transparent shadow-none">
        <AnimatePresence>
          {showContent && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative rounded-3xl overflow-hidden"
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500" />
              
              {/* Animated Background Shapes */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-white/10"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full bg-white/10"
                />
              </div>

              {/* Content */}
              <div className="relative p-8 text-center text-white">
                {/* Close button */}
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="mb-6"
                >
                  <div className="h-24 w-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto">
                    {userType === "client" ? (
                      <Heart className="h-12 w-12 text-white" />
                    ) : (
                      <Trophy className="h-12 w-12 text-white" />
                    )}
                  </div>
                </motion.div>

                {/* Stars */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex justify-center gap-1 mb-4"
                >
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Star className="h-6 w-6 fill-yellow-300 text-yellow-300" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-bold mb-2"
                >
                  {userType === "client" 
                    ? "Thank You for Trusting Our Platform!" 
                    : "Congratulations on Successful Completion!"
                  }
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-white/80 mb-6"
                >
                  {userType === "client" 
                    ? `Your project "${projectName}" with ${professionalName} has been completed successfully.`
                    : `You've successfully completed "${projectName}" for ${clientName}.`
                  }
                </motion.p>

                {/* Amount */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="inline-block px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-sm mb-6"
                >
                  <p className="text-sm text-white/80">
                    {userType === "client" ? "Total Paid" : "Total Earned"}
                  </p>
                  <p className="text-3xl font-bold">${amount.toLocaleString()}</p>
                </motion.div>

                {/* Sparkles */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center gap-2 mb-6"
                >
                  <Sparkles className="h-5 w-5 text-yellow-300" />
                  <PartyPopper className="h-5 w-5 text-pink-300" />
                  <Sparkles className="h-5 w-5 text-yellow-300" />
                </motion.div>

                {/* Actions */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="flex gap-3"
                >
                  <Button 
                    variant="secondary" 
                    className="flex-1 bg-white/20 hover:bg-white/30 text-white border-0"
                    onClick={onDownloadReceipt}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Receipt
                  </Button>
                  <Button 
                    className="flex-1 bg-white text-emerald-600 hover:bg-white/90"
                    onClick={() => {
                      onClose()
                      onViewProject?.()
                    }}
                  >
                    Continue
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}
