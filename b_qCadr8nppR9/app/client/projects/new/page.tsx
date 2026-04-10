'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Plus,
  X,
  DollarSign,
  Calendar,
  CheckCircle2,
  Loader2,
  GripVertical,
  Trash2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { AIRoleDetection } from '@/components/ai/ai-role-detection'
import { skillsList } from '@/lib/mock-data'
import type { RoleSuggestion } from '@/lib/types'

interface Milestone {
  id: string
  title: string
  description: string
  amount: number
  deliverables: string[]
}

export default function NewProjectPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [showAI, setShowAI] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budgetType: 'fixed' as 'fixed' | 'hourly',
    budgetAmount: '',
    deadline: '',
    skills: [] as string[],
  })
  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: '1', title: '', description: '', amount: 0, deliverables: [] },
  ])
  const [skillSearch, setSkillSearch] = useState('')

  const updateFormData = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addSkill = (skill: string) => {
    if (!formData.skills.includes(skill) && formData.skills.length < 10) {
      updateFormData('skills', [...formData.skills, skill])
    }
    setSkillSearch('')
  }

  const removeSkill = (skill: string) => {
    updateFormData('skills', formData.skills.filter((s) => s !== skill))
  }

  const filteredSkills = skillsList.filter(
    (skill) =>
      skill.toLowerCase().includes(skillSearch.toLowerCase()) &&
      !formData.skills.includes(skill)
  )

  const handleAISuggestion = (suggestion: RoleSuggestion) => {
    // Add suggested skills
    const newSkills = [...new Set([...formData.skills, ...suggestion.skills])]
    updateFormData('skills', newSkills.slice(0, 10))
    setShowAI(false)
  }

  const addMilestone = () => {
    setMilestones([
      ...milestones,
      { id: Date.now().toString(), title: '', description: '', amount: 0, deliverables: [] },
    ])
  }

  const removeMilestone = (id: string) => {
    if (milestones.length > 1) {
      setMilestones(milestones.filter((m) => m.id !== id))
    }
  }

  const updateMilestone = (id: string, field: string, value: string | number | string[]) => {
    setMilestones(
      milestones.map((m) =>
        m.id === id ? { ...m, [field]: value } : m
      )
    )
  }

  const handleSubmit = () => {
    // In a real app, this would save to the database
    router.push('/client/projects')
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Post a New Project"
        subtitle="Find the right professional for your needs"
        action={
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Cancel
          </Button>
        }
      />

      <main className="flex-1 p-6">
        <div className="max-w-3xl mx-auto">
          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-4 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-all ${
                    step >= s
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-20 h-1 mx-2 rounded transition-all ${
                      step > s ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Project Details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold mb-1">Project Details</h2>
                  <p className="text-muted-foreground">
                    Describe your project and what you need help with
                  </p>
                </div>

                {/* AI Role Detection */}
                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <CardTitle className="text-base">AI Role Detection</CardTitle>
                    </div>
                    <CardDescription>
                      Not sure what role you need? Let our AI analyze your requirements.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      variant="outline" 
                      onClick={() => setShowAI(true)}
                      className="w-full"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Get AI Suggestions
                    </Button>
                  </CardContent>
                </Card>

                {/* AI Modal */}
                <AnimatePresence>
                  {showAI && (
                    <AIRoleDetection 
                      onClose={() => setShowAI(false)}
                      onSelect={handleAISuggestion}
                    />
                  )}
                </AnimatePresence>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Project Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., E-commerce Website Redesign"
                      value={formData.title}
                      onChange={(e) => updateFormData('title', e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Project Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your project requirements, goals, and any specific details..."
                      value={formData.description}
                      onChange={(e) => updateFormData('description', e.target.value)}
                      className="min-h-[150px] resize-none"
                    />
                  </div>

                  {/* Skills */}
                  <div className="space-y-2">
                    <Label>Required Skills</Label>
                    <div className="relative">
                      <Input
                        placeholder="Search and add skills..."
                        value={skillSearch}
                        onChange={(e) => setSkillSearch(e.target.value)}
                        className="h-12"
                      />
                      {skillSearch && filteredSkills.length > 0 && (
                        <div className="absolute top-full left-0 right-0 z-10 mt-1 max-h-48 overflow-auto rounded-lg border bg-popover p-2 shadow-lg">
                          {filteredSkills.slice(0, 8).map((skill) => (
                            <button
                              key={skill}
                              onClick={() => addSkill(skill)}
                              className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
                            >
                              <Plus className="w-4 h-4 inline mr-2 text-muted-foreground" />
                              {skill}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {formData.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {formData.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="px-3 py-1.5 gap-1"
                          >
                            {skill}
                            <button
                              onClick={() => removeSkill(skill)}
                              className="ml-1 hover:text-destructive"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Budget & Timeline */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold mb-1">Budget & Timeline</h2>
                  <p className="text-muted-foreground">
                    Set your budget and project deadline
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Budget Type</Label>
                    <Select
                      value={formData.budgetType}
                      onValueChange={(value: 'fixed' | 'hourly') => 
                        updateFormData('budgetType', value)
                      }
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fixed">Fixed Price</SelectItem>
                        <SelectItem value="hourly">Hourly Rate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">
                      {formData.budgetType === 'fixed' ? 'Total Budget' : 'Hourly Rate'} (USD)
                    </Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="budget"
                        type="number"
                        placeholder={formData.budgetType === 'fixed' ? '5000' : '100'}
                        value={formData.budgetAmount}
                        onChange={(e) => updateFormData('budgetAmount', e.target.value)}
                        className="h-12 pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="deadline">Project Deadline</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="deadline"
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => updateFormData('deadline', e.target.value)}
                        className="h-12 pl-10"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Milestones */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-xl font-semibold mb-1">Project Milestones</h2>
                  <p className="text-muted-foreground">
                    Break your project into milestones for better tracking
                  </p>
                </div>

                <div className="space-y-4">
                  {milestones.map((milestone, index) => (
                    <Card key={milestone.id}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <GripVertical className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">Milestone {index + 1}</span>
                          </div>
                          {milestones.length > 1 && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => removeMilestone(milestone.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input
                            placeholder="e.g., Research & Discovery Phase"
                            value={milestone.title}
                            onChange={(e) => 
                              updateMilestone(milestone.id, 'title', e.target.value)
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            placeholder="Describe what this milestone includes..."
                            value={milestone.description}
                            onChange={(e) => 
                              updateMilestone(milestone.id, 'description', e.target.value)
                            }
                            className="min-h-[80px] resize-none"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Payment Amount (USD)</Label>
                          <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              type="number"
                              placeholder="1000"
                              value={milestone.amount || ''}
                              onChange={(e) => 
                                updateMilestone(milestone.id, 'amount', parseInt(e.target.value) || 0)
                              }
                              className="pl-9"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  <Button
                    variant="outline"
                    onClick={addMilestone}
                    className="w-full"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Milestone
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <Button
                variant="outline"
                onClick={() => setStep((s) => s - 1)}
                className="flex-1"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <Button
              onClick={() => {
                if (step < 3) {
                  setStep((s) => s + 1)
                } else {
                  handleSubmit()
                }
              }}
              className="flex-1"
            >
              {step === 3 ? (
                <>
                  Post Project
                  <CheckCircle2 className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
