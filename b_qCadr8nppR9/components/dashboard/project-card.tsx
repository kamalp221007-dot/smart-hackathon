'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Clock, 
  DollarSign, 
  Users, 
  CheckCircle2,
  Circle,
  ArrowRight,
  MoreHorizontal,
  Shield,
  Sparkles,
  Lock
} from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { Project, UserRole } from '@/lib/types'

interface ProjectCardProps {
  project: Project
  userRole: UserRole
  index?: number
}

const statusConfig = {
  draft: { label: 'Draft', variant: 'secondary' as const, color: 'bg-muted' },
  open: { label: 'Open', variant: 'default' as const, color: 'bg-primary' },
  in_progress: { label: 'In Progress', variant: 'default' as const, color: 'bg-amber-500' },
  completed: { label: 'Completed', variant: 'secondary' as const, color: 'bg-emerald-500' },
  cancelled: { label: 'Cancelled', variant: 'destructive' as const, color: 'bg-red-500' },
}

// Project cover images based on category
const coverImages = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop',
]

export function ProjectCard({ project, userRole, index = 0 }: ProjectCardProps) {
  const completedMilestones = project.milestones.filter(
    (m) => m.status === 'completed' || m.status === 'paid'
  ).length
  const totalMilestones = project.milestones.length
  const progress = totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0

  const otherParty = userRole === 'client' ? project.professional : project.client
  const linkBase = userRole === 'client' ? '/client/projects' : '/professional/projects'
  
  // Calculate escrow amount (milestones in progress)
  const escrowAmount = project.milestones
    .filter(m => m.status === 'in_progress')
    .reduce((acc, m) => acc + m.amount, 0)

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
      <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card">
        {/* Cover Image */}
        <div className="relative h-32 overflow-hidden">
          <Image
            src={coverImages[index % coverImages.length]}
            alt={project.title}
            fill
            loading={index === 0 ? "eager" : "lazy"}
            priority={index === 0}
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
          
          {/* Status badge overlay */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge 
              className={`text-xs text-white shadow-lg ${statusConfig[project.status].color}`}
            >
              {statusConfig[project.status].label}
            </Badge>
            {escrowAmount > 0 && (
              <Badge className="text-xs bg-emerald-500 text-white shadow-lg flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Escrow
              </Badge>
            )}
          </div>
          
          {/* Dropdown */}
          <div className="absolute top-3 right-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="secondary" 
                  size="icon" 
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white shadow-lg"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`${linkBase}/${project.id}`}>View Details</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/${userRole}/messages`}>Send Message</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`${linkBase}/${project.id}`}>View Milestones</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        <CardContent className="p-5 space-y-4">
          {/* Title */}
          <Link 
            href={`${linkBase}/${project.id}`}
            className="group/link"
          >
            <h3 className="font-semibold text-foreground truncate group-hover/link:text-primary transition-colors">
              {project.title}
            </h3>
          </Link>
          
          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5">
            {project.skills.slice(0, 3).map((skill) => (
              <Badge 
                key={skill} 
                variant="outline" 
                className="text-xs font-normal bg-muted/50 border-0"
              >
                {skill}
              </Badge>
            ))}
            {project.skills.length > 3 && (
              <Badge variant="outline" className="text-xs font-normal bg-muted/50 border-0">
                +{project.skills.length - 3}
              </Badge>
            )}
          </div>

          {/* Progress */}
          {totalMilestones > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">
                  {completedMilestones}/{totalMilestones} milestones
                </span>
              </div>
              <div className="relative">
                <Progress value={progress} className="h-2" />
                {progress > 0 && (
                  <motion.div
                    className="absolute top-0 left-0 h-2 rounded-full bg-gradient-to-r from-primary via-violet-500 to-primary"
                    style={{ width: `${progress}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
                  />
                )}
              </div>
            </div>
          )}

          {/* Footer info */}
          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center gap-2">
              {otherParty && (
                <>
                  <Avatar className="h-7 w-7 ring-2 ring-background">
                    {otherParty.avatar && (
                      <AvatarImage src={otherParty.avatar} alt={otherParty.name} />
                    )}
                    <AvatarFallback className="text-xs">
                      {otherParty.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground truncate max-w-[100px]">
                    {otherParty.name}
                  </span>
                </>
              )}
              {!otherParty && project.applicants.length > 0 && (
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{project.applicants.length} applicants</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              {escrowAmount > 0 && (
                <span className="text-xs text-emerald-500 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  ${escrowAmount.toLocaleString()}
                </span>
              )}
              <span className="text-sm font-bold bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
                ${project.budget.amount.toLocaleString()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
