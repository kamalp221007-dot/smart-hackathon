'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Plus,
  Edit2,
  Trash2,
  ToggleLeft,
  ToggleRight,
  DollarSign,
  Briefcase,
  Star,
  TrendingUp,
  Eye,
  EyeOff,
  MoreVertical,
  CheckCircle,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'

const mockRoles = [
  {
    id: '1',
    title: 'Product Designer',
    description: 'I create user-centered designs for web and mobile applications, focusing on intuitive interfaces and delightful experiences.',
    hourlyRate: 85,
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'User Research', 'Design Systems'],
    experience: 'Expert',
    isActive: true,
    visibility: 'public',
    projectsCompleted: 32,
    totalEarned: 84500,
    averageRating: 4.9,
    profileViews: 245,
  },
  {
    id: '2',
    title: 'Frontend Developer',
    description: 'Building modern, responsive web applications with React, Next.js, and TypeScript. Focus on performance and accessibility.',
    hourlyRate: 95,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    experience: 'Expert',
    isActive: true,
    visibility: 'public',
    projectsCompleted: 18,
    totalEarned: 52000,
    averageRating: 4.8,
    profileViews: 189,
  },
  {
    id: '3',
    title: 'Brand Designer',
    description: 'Creating memorable brand identities including logos, color systems, and visual guidelines.',
    hourlyRate: 75,
    skills: ['Logo Design', 'Brand Strategy', 'Visual Identity', 'Illustration'],
    experience: 'Intermediate',
    isActive: false,
    visibility: 'private',
    projectsCompleted: 8,
    totalEarned: 12000,
    averageRating: 4.7,
    profileViews: 67,
  },
  {
    id: '4',
    title: 'Programming Instructor',
    description: 'Teaching programming fundamentals and advanced concepts through personalized, hands-on sessions. Specializing in web development mentorship.',
    hourlyRate: 65,
    skills: ['Python', 'JavaScript', 'Code Review', 'Mentorship', 'Course Creation'],
    experience: 'Expert',
    isActive: true,
    visibility: 'public',
    projectsCompleted: 24,
    totalEarned: 18500,
    averageRating: 4.9,
    profileViews: 312,
  },
]

const experienceLevels = ['Entry', 'Intermediate', 'Expert']
const availableSkills = [
  'UI/UX Design', 'Figma', 'Prototyping', 'User Research', 'Design Systems',
  'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript',
  'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS',
  // Teaching & Education
  'Online Teaching', 'Curriculum Development', 'Live Teaching', 'Student Assessment',
  'Code Review', 'Mentorship', 'Technical Training', 'Course Creation',
  'ESL Teaching', 'Mathematics', 'Science Tutoring', 'Test Preparation',
  'Music Theory', 'Instrument Training', 'Workshop Facilitation', 'Leadership Training',
  'Logo Design', 'Brand Strategy', 'Visual Identity', 'Illustration',
]

export default function ProfessionalRolesPage() {
  const [roles, setRoles] = useState(mockRoles)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const toggleRoleActive = (id: string) => {
    setRoles(prev =>
      prev.map(role =>
        role.id === id ? { ...role, isActive: !role.isActive } : role
      )
    )
  }

  const toggleVisibility = (id: string) => {
    setRoles(prev =>
      prev.map(role =>
        role.id === id
          ? { ...role, visibility: role.visibility === 'public' ? 'private' : 'public' }
          : role
      )
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader
        title="My Roles"
        subtitle="Manage your professional roles and visibility"
        userRole="professional"
      />

      <main className="flex-1 p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <Briefcase className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xl font-bold">{roles.length}</p>
                <p className="text-xs text-muted-foreground">Total Roles</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <CheckCircle className="h-6 w-6 mx-auto mb-2 text-success" />
                <p className="text-xl font-bold">{roles.filter(r => r.isActive).length}</p>
                <p className="text-xs text-muted-foreground">Active Roles</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <Eye className="h-6 w-6 mx-auto mb-2 text-info" />
                <p className="text-xl font-bold">
                  {roles.reduce((sum, r) => sum + r.profileViews, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Profile Views</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-6 w-6 mx-auto mb-2 text-warning" />
                <p className="text-xl font-bold">
                  ${Math.round(roles.reduce((sum, r) => sum + r.totalEarned, 0) / 1000)}k
                </p>
                <p className="text-xs text-muted-foreground">Total Earned</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Add Role Button */}
          <div className="flex justify-end">
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add New Role
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Add New Role</DialogTitle>
                  <DialogDescription>
                    Create a new professional role to attract different types of projects
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Role Title</Label>
                    <Input placeholder="e.g., Full-Stack Developer" />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea 
                      placeholder="Describe your expertise and what you offer..."
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Hourly Rate ($)</Label>
                      <Input type="number" placeholder="85" />
                    </div>
                    <div className="space-y-2">
                      <Label>Experience Level</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          {experienceLevels.map((level) => (
                            <SelectItem key={level} value={level.toLowerCase()}>
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Skills (comma separated)</Label>
                    <Input placeholder="React, TypeScript, Node.js" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsAddDialogOpen(false)}>
                    Create Role
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Roles List */}
          <div className="space-y-4">
            {roles.map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`glass-card transition-all ${!role.isActive ? 'opacity-60' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Role Info */}
                      <div className="flex-1 space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-lg font-semibold">{role.title}</h3>
                              <Badge variant={role.isActive ? 'default' : 'secondary'}>
                                {role.isActive ? 'Active' : 'Inactive'}
                              </Badge>
                              <Badge variant="outline" className="gap-1">
                                {role.visibility === 'public' ? (
                                  <Eye className="h-3 w-3" />
                                ) : (
                                  <EyeOff className="h-3 w-3" />
                                )}
                                {role.visibility}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {role.experience} • ${role.hourlyRate}/hr
                            </p>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit2 className="mr-2 h-4 w-4" />
                                Edit Role
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => toggleVisibility(role.id)}
                              >
                                {role.visibility === 'public' ? (
                                  <>
                                    <EyeOff className="mr-2 h-4 w-4" />
                                    Make Private
                                  </>
                                ) : (
                                  <>
                                    <Eye className="mr-2 h-4 w-4" />
                                    Make Public
                                  </>
                                )}
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Role
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <p className="text-sm text-muted-foreground">
                          {role.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {role.skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:w-auto">
                        <div className="text-center p-3 rounded-lg bg-muted/50">
                          <Briefcase className="h-4 w-4 mx-auto mb-1 text-primary" />
                          <p className="text-lg font-bold">{role.projectsCompleted}</p>
                          <p className="text-xs text-muted-foreground">Projects</p>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-muted/50">
                          <DollarSign className="h-4 w-4 mx-auto mb-1 text-success" />
                          <p className="text-lg font-bold">${Math.round(role.totalEarned / 1000)}k</p>
                          <p className="text-xs text-muted-foreground">Earned</p>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-muted/50">
                          <Star className="h-4 w-4 mx-auto mb-1 text-warning" />
                          <p className="text-lg font-bold">{role.averageRating}</p>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-muted/50">
                          <Eye className="h-4 w-4 mx-auto mb-1 text-info" />
                          <p className="text-lg font-bold">{role.profileViews}</p>
                          <p className="text-xs text-muted-foreground">Views</p>
                        </div>
                      </div>

                      {/* Toggle */}
                      <div className="flex items-center gap-2 lg:flex-col lg:justify-center">
                        <Switch
                          checked={role.isActive}
                          onCheckedChange={() => toggleRoleActive(role.id)}
                        />
                        <span className="text-xs text-muted-foreground">
                          {role.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Tips Card */}
          <Card className="glass-subtle border-primary/20">
            <CardContent className="p-6">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                Tips for Better Visibility
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Keep your roles active to appear in search results</li>
                <li>Add relevant skills that match current market demands</li>
                <li>Set competitive hourly rates based on your experience level</li>
                <li>Write detailed descriptions highlighting your unique value</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
