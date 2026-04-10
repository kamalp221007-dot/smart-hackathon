'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, CheckCircle2, Clock, ArrowRight, Wallet } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface EscrowItem {
  id: string
  projectName: string
  amount: number
  status: 'held' | 'pending_release' | 'released'
  milestoneTitle: string
  dueDate?: string
}

interface EscrowStatusProps {
  items: EscrowItem[]
  totalInEscrow: number
  totalPendingRelease: number
  userRole: 'client' | 'professional'
}

export function EscrowStatus({ items, totalInEscrow, totalPendingRelease, userRole }: EscrowStatusProps) {
  const statusConfig = {
    held: { 
      label: 'Secured in Escrow', 
      icon: Lock, 
      color: 'text-info',
      bgColor: 'bg-info/10',
      borderColor: 'border-info/30'
    },
    pending_release: { 
      label: 'Pending Release', 
      icon: Clock, 
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/30'
    },
    released: { 
      label: 'Released', 
      icon: CheckCircle2, 
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/30'
    },
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="overflow-hidden border-0 shadow-xl">
        {/* Header with gradient */}
        <div className="gradient-escrow p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-white/20 backdrop-blur-sm">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Escrow Protection</h3>
                <p className="text-sm text-white/80">Your funds are secure</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">
                ${totalInEscrow.toLocaleString()}
              </p>
              <p className="text-sm text-white/80">Total in Escrow</p>
            </div>
          </div>
        </div>
        
        <CardContent className="p-6 space-y-4">
          {/* Summary stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4 text-info" />
                <span className="text-sm text-muted-foreground">Secured</span>
              </div>
              <p className="text-xl font-semibold">${(totalInEscrow - totalPendingRelease).toLocaleString()}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/50">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-warning" />
                <span className="text-sm text-muted-foreground">Pending</span>
              </div>
              <p className="text-xl font-semibold">${totalPendingRelease.toLocaleString()}</p>
            </div>
          </div>

          {/* Escrow items */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-muted-foreground">Active Escrow</h4>
            {items.slice(0, 3).map((item, index) => {
              const config = statusConfig[item.status]
              const Icon = config.icon
              
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl border ${config.borderColor} ${config.bgColor}/30`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${config.bgColor}`}>
                        <Icon className={`w-4 h-4 ${config.color}`} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{item.projectName}</p>
                        <p className="text-xs text-muted-foreground">{item.milestoneTitle}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${item.amount.toLocaleString()}</p>
                      <Badge variant="outline" className={`text-xs ${config.color} border-current`}>
                        {config.label}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* CTA */}
          <Button variant="outline" className="w-full group" asChild>
            <Link href={`/${userRole}/payments`}>
              <Wallet className="w-4 h-4 mr-2" />
              View All Payments
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
