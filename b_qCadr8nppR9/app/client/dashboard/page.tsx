'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus, ArrowRight, Sparkles, Shield, TrendingUp, Star, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { ProjectCard } from '@/components/dashboard/project-card'
import { EscrowStatus } from '@/components/dashboard/escrow-status'
import { 
  mockClientStats, 
  mockProjects, 
  mockConversations,
  mockClient
} from '@/lib/mock-data'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { formatDistanceToNow } from 'date-fns'

// Mock escrow data
const escrowItems = [
  { id: '1', projectName: 'E-Commerce Platform', amount: 4500, status: 'held' as const, milestoneTitle: 'Phase 2: Backend Development' },
  { id: '2', projectName: 'Mobile App UI', amount: 2200, status: 'pending_release' as const, milestoneTitle: 'Design System Complete' },
  { id: '3', projectName: 'Brand Identity', amount: 1800, status: 'held' as const, milestoneTitle: 'Logo Design' },
]

export default function ClientDashboardPage() {
  const activeProjects = mockProjects.filter(
    (p) => p.status === 'in_progress' || p.status === 'open'
  )

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <DashboardHeader 
        title={`Welcome back, ${mockClient.name.split(' ')[0]}`}
        subtitle="Here's what's happening with your projects"
        action={
          <Button asChild className="bg-gradient-to-r from-primary to-violet-600 hover:from-primary/90 hover:to-violet-600/90 shadow-lg shadow-primary/25">
            <Link href="/client/projects/new">
              <Zap className="w-4 h-4 mr-2" />
              New Project
            </Link>
          </Button>
        }
      />

      <main className="flex-1 p-6 space-y-8">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-violet-600 to-purple-700 p-6 text-white shadow-2xl shadow-primary/20"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=400&fit=crop')] opacity-10 mix-blend-overlay" />
          <div className="relative z-10 flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium text-white/90">Escrow Protected Platform</span>
              </div>
              <h2 className="text-2xl font-bold">Your funds are always secure</h2>
              <p className="text-white/80 max-w-md">
                Every payment is held in escrow until milestones are approved. Work with confidence.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <p className="text-3xl font-bold">${mockClientStats.pendingPayments.toLocaleString()}</p>
                <p className="text-xs text-white/70">In Escrow</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                <p className="text-3xl font-bold">{mockClientStats.activeProjects}</p>
                <p className="text-xs text-white/70">Active Projects</p>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -left-10 -top-10 w-32 h-32 rounded-full bg-violet-400/20 blur-2xl" />
        </motion.div>
        
        {/* Stats */}
        <StatsCards stats={mockClientStats} userRole="client" />

        {/* Main content grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Active Projects */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Active Projects</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/client/projects">
                  View all
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {activeProjects.slice(0, 4).map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  userRole="client"
                  index={index}
                />
              ))}
            </div>

            {activeProjects.length === 0 && (
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-10">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                    <Plus className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <h3 className="font-medium mb-1">No active projects</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get started by posting your first project
                  </p>
                  <Button asChild>
                    <Link href="/client/projects/new">
                      <Plus className="w-4 h-4 mr-2" />
                      Post a Project
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Escrow Status */}
            <EscrowStatus 
              items={escrowItems}
              totalInEscrow={8500}
              totalPendingRelease={2200}
              userRole="client"
            />
            
            {/* AI Assistant Quick Access */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="overflow-hidden border-0 shadow-lg bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-background">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <motion.div 
                      className="p-3 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Sparkles className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <CardTitle className="text-base">AI Role Detection</CardTitle>
                      <CardDescription className="text-xs">
                        Find the right professional
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Describe what you need and our AI will suggest the perfect role.
                  </p>
                  <Button className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 shadow-lg" asChild>
                    <Link href="/client/projects/new">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Try AI Assistant
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Messages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Recent Messages</CardTitle>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/client/messages">
                        View all
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockConversations.slice(0, 3).map((conversation) => {
                    const otherParty = conversation.participants.find(
                      (p) => p.id !== mockClient.id
                    )
                    if (!otherParty) return null

                    return (
                      <Link 
                        key={conversation.id}
                        href={`/client/messages/${conversation.id}`}
                        className="flex items-start gap-3 p-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <Avatar className="h-9 w-9">
                          {otherParty.avatar && (
                            <AvatarImage src={otherParty.avatar} alt={otherParty.name} />
                          )}
                          <AvatarFallback>
                            {otherParty.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium truncate">
                              {otherParty.name}
                            </span>
                            {conversation.unreadCount > 0 && (
                              <Badge className="h-5 w-5 p-0 flex items-center justify-center text-[10px]">
                                {conversation.unreadCount}
                              </Badge>
                            )}
                          </div>
                          {conversation.lastMessage && (
                            <p className="text-xs text-muted-foreground truncate">
                              {conversation.lastMessage.content}
                            </p>
                          )}
                        </div>
                        {conversation.lastMessage && (
                          <span className="text-xs text-muted-foreground flex-shrink-0">
                            {formatDistanceToNow(conversation.lastMessage.createdAt, { addSuffix: false })}
                          </span>
                        )}
                      </Link>
                    )
                  })}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
