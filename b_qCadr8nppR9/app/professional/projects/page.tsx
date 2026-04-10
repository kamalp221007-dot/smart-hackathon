'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FolderKanban,
  Clock,
  DollarSign,
  Calendar,
  CheckCircle,
  AlertCircle,
  Play,
  Pause,
  MoreVertical,
  ChevronRight,
  MessageSquare,
  FileText,
  Users,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { toast } from 'sonner'

const mockActiveProjects = [
  {
    id: '1',
    title: 'E-Commerce Platform Redesign',
    client: {
      name: 'TechStart Inc.',
      avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&h=150&fit=crop',
    },
    role: 'Product Designer',
    status: 'in_progress',
    progress: 65,
    budget: '$8,500',
    earned: '$5,525',
    deadline: 'Apr 30, 2026',
    hoursLogged: 42,
    currentMilestone: 'UI Design Implementation',
    totalMilestones: 5,
    completedMilestones: 3,
  },
  {
    id: '2',
    title: 'Mobile App Development',
    client: {
      name: 'HealthTech Co.',
      avatar: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=150&h=150&fit=crop',
    },
    role: 'Full-Stack Developer',
    status: 'in_progress',
    progress: 35,
    budget: '$12,000',
    earned: '$4,200',
    deadline: 'May 15, 2026',
    hoursLogged: 28,
    currentMilestone: 'Backend API Development',
    totalMilestones: 6,
    completedMilestones: 2,
  },
  {
    id: '3',
    title: 'Brand Identity Package',
    client: {
      name: 'Creative Agency',
      avatar: 'https://images.unsplash.com/photo-1572021335469-31706a17ber?w=150&h=150&fit=crop',
    },
    role: 'Brand Designer',
    status: 'paused',
    progress: 80,
    budget: '$3,500',
    earned: '$2,800',
    deadline: 'Apr 20, 2026',
    hoursLogged: 18,
    currentMilestone: 'Final Revisions',
    totalMilestones: 4,
    completedMilestones: 3,
  },
]

const mockCompletedProjects = [
  {
    id: '4',
    title: 'Dashboard Analytics Tool',
    client: {
      name: 'DataViz Ltd.',
      avatar: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150&h=150&fit=crop',
    },
    role: 'Frontend Developer',
    completedDate: 'Mar 15, 2026',
    totalEarned: '$6,500',
    rating: 5,
    review: 'Excellent work! Delivered on time with great quality.',
  },
  {
    id: '5',
    title: 'API Integration Service',
    client: {
      name: 'ConnectHub',
      avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&h=150&fit=crop',
    },
    role: 'Backend Developer',
    completedDate: 'Feb 28, 2026',
    totalEarned: '$4,200',
    rating: 4.8,
    review: 'Great communication and technical skills.',
  },
]

export default function ProfessionalProjectsPage() {
  const [activeTab, setActiveTab] = useState('active')

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader
        title="My Projects"
        subtitle="Manage your active and completed projects"
        userRole="professional"
      />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <FolderKanban className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">Active Projects</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 mx-auto mb-2 text-info" />
                <p className="text-2xl font-bold">88</p>
                <p className="text-xs text-muted-foreground">Hours This Month</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-success" />
                <p className="text-2xl font-bold">$12.5k</p>
                <p className="text-xs text-muted-foreground">Earned This Month</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-8 w-8 mx-auto mb-2 text-warning" />
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-muted-foreground">Milestones Due</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Projects Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="active">Active Projects</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="space-y-4">
              {mockActiveProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card hover:shadow-lg hover:shadow-primary/5 transition-all">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                        {/* Project Info */}
                        <div className="flex-1 space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={project.client.avatar} />
                                <AvatarFallback>{project.client.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <h3 className="font-semibold">{project.title}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {project.client.name} • {project.role}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={project.status === 'in_progress' ? 'default' : 'secondary'}
                                className="gap-1"
                              >
                                {project.status === 'in_progress' ? (
                                  <Play className="h-3 w-3" />
                                ) : (
                                  <Pause className="h-3 w-3" />
                                )}
                                {project.status === 'in_progress' ? 'In Progress' : 'Paused'}
                              </Badge>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => toast.info("Contract view coming soon")}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    View Contract
                                  </DropdownMenuItem>
                                  <DropdownMenuItem asChild>
                                    <Link href="/professional/messages">
                                      <MessageSquare className="mr-2 h-4 w-4" />
                                      Message Client
                                    </Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => toast.info("Team view coming soon")}>
                                    <Users className="mr-2 h-4 w-4" />
                                    View Team
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </div>

                          {/* Progress */}
                          <div>
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-muted-foreground">
                                {project.currentMilestone}
                              </span>
                              <span className="font-medium">{project.progress}%</span>
                            </div>
                            <Progress value={project.progress} className="h-2" />
                            <p className="text-xs text-muted-foreground mt-1">
                              {project.completedMilestones} of {project.totalMilestones} milestones completed
                            </p>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 lg:w-80">
                          <div className="text-center p-3 rounded-lg bg-muted/50">
                            <DollarSign className="h-4 w-4 mx-auto mb-1 text-success" />
                            <p className="text-sm font-semibold">{project.earned}</p>
                            <p className="text-xs text-muted-foreground">Earned</p>
                          </div>
                          <div className="text-center p-3 rounded-lg bg-muted/50">
                            <Clock className="h-4 w-4 mx-auto mb-1 text-info" />
                            <p className="text-sm font-semibold">{project.hoursLogged}h</p>
                            <p className="text-xs text-muted-foreground">Logged</p>
                          </div>
                          <div className="text-center p-3 rounded-lg bg-muted/50">
                            <Calendar className="h-4 w-4 mx-auto mb-1 text-warning" />
                            <p className="text-sm font-semibold">{project.deadline.split(',')[0]}</p>
                            <p className="text-xs text-muted-foreground">Deadline</p>
                          </div>
                        </div>

                        {/* Action */}
                        <Button asChild>
                          <Link href={`/professional/projects/${project.id}`}>
                            View Details
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {mockCompletedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={project.client.avatar} />
                          <AvatarFallback>{project.client.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h3 className="font-semibold">{project.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {project.client.name} • {project.role}
                          </p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <p className="text-lg font-bold text-success">{project.totalEarned}</p>
                            <p className="text-xs text-muted-foreground">Earned</p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <span
                                  key={i}
                                  className={`text-lg ${i < Math.floor(project.rating) ? 'text-warning' : 'text-muted'}`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-muted-foreground">{project.rating} rating</p>
                          </div>
                          <Badge variant="secondary">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Completed
                          </Badge>
                        </div>
                      </div>
                      {project.review && (
                        <div className="mt-4 p-3 rounded-lg bg-muted/50">
                          <p className="text-sm text-muted-foreground italic">
                            &quot;{project.review}&quot;
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
