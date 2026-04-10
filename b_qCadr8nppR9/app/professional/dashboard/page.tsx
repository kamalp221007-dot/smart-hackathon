'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Sparkles, 
  Star,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2,
  Circle,
  Shield,
  Zap,
  DollarSign,
  Lock
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { OpportunityCard } from '@/components/dashboard/opportunity-card'
import { EscrowStatus } from '@/components/dashboard/escrow-status'
import { 
  mockProfessionalStats, 
  mockOpportunities, 
  mockProjects,
  mockCurrentProfessional
} from '@/lib/mock-data'
import { formatDistanceToNow } from 'date-fns'

const availabilityOptions = [
  { value: 'available', label: 'Available', color: 'bg-emerald-500' },
  { value: 'limited', label: 'Limited', color: 'bg-amber-500' },
  { value: 'unavailable', label: 'Unavailable', color: 'bg-muted' },
]

// Mock escrow data for professional
const professionalEscrowItems = [
  { id: '1', projectName: 'E-Commerce Platform', amount: 4500, status: 'pending_release' as const, milestoneTitle: 'Phase 2: Backend Development' },
  { id: '2', projectName: 'Mobile App UI', amount: 2200, status: 'held' as const, milestoneTitle: 'Design System Complete' },
  { id: '3', projectName: 'Brand Identity', amount: 1800, status: 'held' as const, milestoneTitle: 'Logo Design' },
]

export default function ProfessionalDashboardPage() {
  const [availability, setAvailability] = useState(mockCurrentProfessional.availability)
  
  const activeProjects = mockProjects.filter(
    (p) => p.professionalId === mockCurrentProfessional.id && p.status === 'in_progress'
  )

  const topOpportunities = mockOpportunities
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
    .slice(0, 3)

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <DashboardHeader 
        title={`Welcome back, ${mockCurrentProfessional.name.split(' ')[0]}`}
        subtitle="Here's your activity overview"
        action={
          <div className="flex items-center gap-2 bg-muted/50 rounded-full p-1">
            {availabilityOptions.map((option) => (
              <Button
                key={option.value}
                variant={availability === option.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setAvailability(option.value as typeof availability)}
                className={`gap-2 rounded-full ${availability === option.value ? 'shadow-lg' : ''}`}
              >
                <motion.div 
                  className={`w-2 h-2 rounded-full ${option.color}`}
                  animate={availability === option.value ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ repeat: availability === option.value ? Infinity : 0, duration: 2 }}
                />
                {option.label}
              </Button>
            ))}
          </div>
        }
      />

      <main className="flex-1 p-6 space-y-8">
        {/* Earnings Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-700 p-6 text-white shadow-2xl shadow-emerald-500/20"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&h=400&fit=crop')] opacity-10 mix-blend-overlay" />
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5" />
                <span className="text-sm font-medium text-white/90">Escrow Protected Earnings</span>
              </div>
              <h2 className="text-2xl font-bold">Your earnings are secure</h2>
              <p className="text-white/80 max-w-md">
                Funds are released automatically when clients approve your milestones.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <p className="text-3xl font-bold">${mockProfessionalStats.pendingPayments.toLocaleString()}</p>
                <p className="text-xs text-white/70">Pending Release</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <p className="text-3xl font-bold">${(mockProfessionalStats.totalEarned || 0).toLocaleString()}</p>
                <p className="text-xs text-white/70">Total Earned</p>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full bg-teal-400/20 blur-2xl" />
        </motion.div>
        
        {/* Stats */}
        <StatsCards stats={mockProfessionalStats} userRole="professional" />

        {/* Main content grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left column - Opportunities */}
          <div className="lg:col-span-2 space-y-6">
            {/* Top Opportunities */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">Top Opportunities</h2>
                  <Badge variant="secondary" className="gap-1">
                    <Sparkles className="w-3 h-3" />
                    AI Matched
                  </Badge>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/professional/opportunities">
                    View all
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {topOpportunities.map((opportunity, index) => (
                  <OpportunityCard 
                    key={opportunity.id}
                    opportunity={opportunity}
                    index={index}
                  />
                ))}
              </div>
            </div>

            {/* Active Projects */}
            {activeProjects.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Active Projects</h2>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/professional/projects">
                      View all
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>

                <div className="space-y-4">
                  {activeProjects.map((project) => {
                    const completedMilestones = project.milestones.filter(
                      (m) => m.status === 'completed' || m.status === 'paid'
                    ).length
                    const currentMilestone = project.milestones.find(
                      (m) => m.status === 'in_progress'
                    )
                    const progress = project.milestones.length > 0 
                      ? (completedMilestones / project.milestones.length) * 100 
                      : 0

                    return (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <Card>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between gap-4 mb-4">
                              <div className="flex items-start gap-3">
                                <Avatar className="h-10 w-10">
                                  <AvatarImage 
                                    src={project.client.avatar} 
                                    alt={project.client.name} 
                                  />
                                  <AvatarFallback>
                                    {project.client.name.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="font-semibold">{project.title}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {project.client.name}
                                  </p>
                                </div>
                              </div>
                              <Badge variant="default">In Progress</Badge>
                            </div>

                            {/* Progress */}
                            <div className="space-y-2 mb-4">
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="font-medium">
                                  {completedMilestones}/{project.milestones.length} milestones
                                </span>
                              </div>
                              <Progress value={progress} className="h-2" />
                            </div>

                            {/* Current milestone */}
                            {currentMilestone && (
                              <div className="p-3 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-2 mb-1">
                                  <Clock className="w-4 h-4 text-primary" />
                                  <span className="text-sm font-medium">Current: {currentMilestone.title}</span>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  ${currentMilestone.amount.toLocaleString()} - Due {currentMilestone.dueDate 
                                    ? formatDistanceToNow(currentMilestone.dueDate, { addSuffix: true })
                                    : 'TBD'
                                  }
                                </p>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Escrow Status */}
            <EscrowStatus 
              items={professionalEscrowItems}
              totalInEscrow={8500}
              totalPendingRelease={4500}
              userRole="professional"
            />
            
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage 
                        src={mockCurrentProfessional.avatar} 
                        alt={mockCurrentProfessional.name} 
                      />
                      <AvatarFallback>
                        {mockCurrentProfessional.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-base">{mockCurrentProfessional.name}</CardTitle>
                        {mockCurrentProfessional.isVerified && (
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <CardDescription className="text-xs">
                        {mockCurrentProfessional.headline.split('|')[0].trim()}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(mockCurrentProfessional.rating)
                              ? 'text-warning fill-warning'
                              : 'text-muted'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{mockCurrentProfessional.rating}</span>
                    <span className="text-xs text-muted-foreground">
                      ({mockCurrentProfessional.reviewCount} reviews)
                    </span>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-muted/50 text-center">
                      <p className="text-2xl font-bold">{mockCurrentProfessional.completedProjects}</p>
                      <p className="text-xs text-muted-foreground">Projects</p>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50 text-center">
                      <p className="text-2xl font-bold">${Math.round(mockCurrentProfessional.totalEarned / 1000)}k</p>
                      <p className="text-xs text-muted-foreground">Earned</p>
                    </div>
                  </div>

                  {/* Badges */}
                  {mockCurrentProfessional.badges.length > 0 && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Achievements</p>
                      <div className="flex flex-wrap gap-2">
                        {mockCurrentProfessional.badges.map((badge) => (
                          <Badge key={badge.id} variant="outline" className="gap-1 py-1">
                            <Award className="w-3 h-3 text-primary" />
                            {badge.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link href="/professional/profile">
                      Edit Profile
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Active Roles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">My Roles</CardTitle>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/professional/roles">
                        Manage
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockCurrentProfessional.roles.filter(r => r.isActive).map((role) => (
                    <div 
                      key={role.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div>
                        <p className="text-sm font-medium">{role.title}</p>
                        <p className="text-xs text-muted-foreground">
                          ${role.hourlyRate}/hr
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        Active
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
