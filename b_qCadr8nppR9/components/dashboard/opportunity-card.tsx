'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Clock, 
  DollarSign, 
  Users, 
  CheckCircle2,
  ArrowRight,
  Calendar,
  Sparkles,
  Building2,
  Shield,
  Zap,
  Send,
  Loader2
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import type { Opportunity } from '@/lib/types'
import { formatDistanceToNow } from 'date-fns'

interface OpportunityCardProps {
  opportunity: Opportunity
  index?: number
}

const matchGradients = {
  high: 'from-emerald-500 to-teal-600',
  medium: 'from-amber-500 to-orange-600',
  low: 'from-slate-400 to-slate-500',
}

export function OpportunityCard({ opportunity, index = 0 }: OpportunityCardProps) {
  const [isApplying, setIsApplying] = useState(false)
  const [applicationMessage, setApplicationMessage] = useState('')
  const [hasApplied, setHasApplied] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  
  const matchLevel = opportunity.matchScore && opportunity.matchScore >= 80 
    ? 'high' 
    : opportunity.matchScore && opportunity.matchScore >= 60 
    ? 'medium' 
    : 'low'

  const handleApply = async () => {
    if (!applicationMessage.trim()) {
      toast.error('Please enter a cover letter')
      return
    }
    setIsApplying(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsApplying(false)
    setHasApplied(true)
    setDialogOpen(false)
    setApplicationMessage('')
    toast.success('Application submitted successfully!', {
      description: `Your application for "${opportunity.title}" has been sent to the client.`
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        delay: index * 0.1,
        type: 'spring',
        stiffness: 100,
        damping: 15
      }}
      whileHover={{ y: -4 }}
    >
      <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        {/* Match score indicator bar */}
        {opportunity.matchScore && (
          <div className={`h-1 bg-gradient-to-r ${matchGradients[matchLevel]}`} />
        )}
        
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <motion.div whileHover={{ scale: 1.1 }} transition={{ type: 'spring' }}>
                <Avatar className="h-12 w-12 ring-2 ring-background shadow-lg">
                  {opportunity.client.avatar && (
                    <AvatarImage src={opportunity.client.avatar} alt={opportunity.client.name} />
                  )}
                  <AvatarFallback className="bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                    <Building2 className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{opportunity.client.name}</span>
                  {opportunity.client.isVerified && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </motion.div>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  Posted {formatDistanceToNow(opportunity.postedAt, { addSuffix: true })}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2">
              {opportunity.matchScore && (
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
                >
                  <Badge 
                    className={`gap-1 bg-gradient-to-r ${matchGradients[matchLevel]} text-white border-0 shadow-lg`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {opportunity.matchScore}% match
                  </Badge>
                </motion.div>
              )}
              <Badge variant="outline" className="gap-1 text-xs text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800">
                <Shield className="w-3 h-3" />
                Escrow
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Title */}
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {opportunity.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {opportunity.description}
            </p>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5">
            {opportunity.skills.slice(0, 4).map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.1 * i }}
              >
                <Badge variant="outline" className="text-xs font-normal bg-muted/50 border-0">
                  {skill}
                </Badge>
              </motion.div>
            ))}
            {opportunity.skills.length > 4 && (
              <Badge variant="outline" className="text-xs font-normal bg-muted/50 border-0">
                +{opportunity.skills.length - 4}
              </Badge>
            )}
          </div>

          {/* Footer info */}
          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <div className="p-1.5 rounded-md bg-gradient-to-br from-violet-500/10 to-purple-500/10">
                  <DollarSign className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                </div>
                <span className="font-semibold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  {opportunity.budget.type === 'fixed' 
                    ? `$${opportunity.budget.amount.toLocaleString()}`
                    : `$${opportunity.budget.amount}/hr`
                  }
                </span>
              </div>
              {opportunity.deadline && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-xs">{new Date(opportunity.deadline).toLocaleDateString()}</span>
                </div>
              )}
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                <span className="text-xs">{opportunity.applicantCount} applied</span>
              </div>
            </div>
            
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="sm" 
                    disabled={hasApplied}
                    className="gap-1.5 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-100"
                  >
                    {hasApplied ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Applied
                      </>
                    ) : (
                      <>
                        <Zap className="w-3.5 h-3.5" />
                        Apply
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </Button>
                </motion.div>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Apply to Project</DialogTitle>
                  <DialogDescription>
                    Send your application for &ldquo;{opportunity.title}&rdquo;
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                    <div className="flex items-center gap-3">
                      <Shield className="h-8 w-8 text-violet-500" />
                      <div>
                        <p className="font-medium">Escrow Protected</p>
                        <p className="text-sm text-muted-foreground">
                          {opportunity.budget.type === 'fixed' 
                            ? `$${opportunity.budget.amount.toLocaleString()} project value`
                            : `$${opportunity.budget.amount}/hr rate`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Cover Letter
                    </label>
                    <Textarea
                      placeholder="Explain why you're the perfect fit for this project..."
                      value={applicationMessage}
                      onChange={(e) => setApplicationMessage(e.target.value)}
                      rows={5}
                    />
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground">
                      Your profile, portfolio, and verified credentials will be shared with the client.
                    </p>
                  </div>
                  <Button 
                    className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700"
                    onClick={handleApply}
                    disabled={isApplying || !applicationMessage.trim()}
                  >
                    {isApplying ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Sending Application...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Application
                      </>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
