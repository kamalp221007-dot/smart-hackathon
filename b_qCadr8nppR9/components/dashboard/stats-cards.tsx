'use client'

import { motion } from 'framer-motion'
import { 
  FolderKanban, 
  CheckCircle2, 
  Clock, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Shield,
  Lock
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import type { DashboardStats, UserRole } from '@/lib/types'

interface StatsCardsProps {
  stats: DashboardStats
  userRole: UserRole
}

const gradients = [
  'from-violet-500/20 via-purple-500/10 to-transparent',
  'from-emerald-500/20 via-teal-500/10 to-transparent',
  'from-amber-500/20 via-orange-500/10 to-transparent',
  'from-cyan-500/20 via-blue-500/10 to-transparent',
]

const iconGradients = [
  'bg-gradient-to-br from-violet-500 to-purple-600',
  'bg-gradient-to-br from-emerald-500 to-teal-600',
  'bg-gradient-to-br from-amber-500 to-orange-600',
  'bg-gradient-to-br from-cyan-500 to-blue-600',
]

export function StatsCards({ stats, userRole }: StatsCardsProps) {
  const clientCards = [
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      icon: FolderKanban,
      change: '+2 this month',
      trend: 'up' as const,
    },
    {
      title: 'Completed',
      value: stats.completedProjects,
      icon: CheckCircle2,
      change: '+5 this month',
      trend: 'up' as const,
    },
    {
      title: 'Total Spent',
      value: `$${(stats.totalSpent || 0).toLocaleString()}`,
      icon: DollarSign,
      change: '+$8,500 this month',
      trend: 'up' as const,
    },
    {
      title: 'In Escrow',
      value: `$${stats.pendingPayments.toLocaleString()}`,
      icon: Shield,
      change: 'Protected funds',
      trend: 'neutral' as const,
      isEscrow: true,
    },
  ]

  const professionalCards = [
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      icon: FolderKanban,
      change: '+1 this week',
      trend: 'up' as const,
    },
    {
      title: 'Completed',
      value: stats.completedProjects,
      icon: CheckCircle2,
      change: '+3 this month',
      trend: 'up' as const,
    },
    {
      title: 'Total Earned',
      value: `$${(stats.totalEarned || 0).toLocaleString()}`,
      icon: DollarSign,
      change: '+$12,500 this month',
      trend: 'up' as const,
    },
    {
      title: 'Pending Release',
      value: `$${stats.pendingPayments.toLocaleString()}`,
      icon: Lock,
      change: 'In escrow',
      trend: 'neutral' as const,
      isEscrow: true,
    },
  ]

  const cards = userRole === 'client' ? clientCards : professionalCards

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            delay: index * 0.1,
            type: 'spring',
            stiffness: 100,
            damping: 15
          }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
        >
          <Card className={`relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${card.isEscrow ? 'ring-1 ring-emerald-500/30' : ''}`}>
            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-60`} />
            
            {/* Animated glow for escrow cards */}
            {card.isEscrow && (
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/20 to-emerald-500/10"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{ backgroundSize: '200% 100%' }}
              />
            )}
            
            <CardContent className="relative p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground flex items-center gap-1.5">
                    {card.isEscrow && <Shield className="w-3.5 h-3.5 text-emerald-500" />}
                    {card.title}
                  </p>
                  <motion.p 
                    className="text-3xl font-bold tracking-tight"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
                  >
                    {card.value}
                  </motion.p>
                  <div className="flex items-center gap-1.5 text-xs">
                    {card.trend === 'up' && (
                      <span className="flex items-center gap-0.5 text-emerald-500 font-medium">
                        <TrendingUp className="w-3 h-3" />
                      </span>
                    )}
                    {card.trend === 'down' && (
                      <span className="flex items-center gap-0.5 text-red-500 font-medium">
                        <TrendingDown className="w-3 h-3" />
                      </span>
                    )}
                    <span className="text-muted-foreground">{card.change}</span>
                  </div>
                </div>
                <motion.div 
                  className={`p-3 rounded-xl ${iconGradients[index]} shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <card.icon className="w-5 h-5 text-white" />
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
