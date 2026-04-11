'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  ArrowRight, 
  User, 
  Briefcase, 
  Shield, 
  CheckCircle2,
  Sparkles,
  Plus,
  X,
  DollarSign,
  Mail
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { skillsList } from '@/lib/mock-data'

const steps = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Professional Profile', icon: Briefcase },
  { id: 3, title: 'Skills & Rate', icon: DollarSign },
  { id: 4, title: 'Verification', icon: Shield },
]

export default function ProfessionalOnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    headline: '',
    bio: '',
    skills: [] as string[],
    hourlyRate: '',
  })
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

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1)
    } else {
      // Complete onboarding
      router.push('/professional/dashboard')
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    } else {
      router.push('/')
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => updateFormData('fullName', e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@email.com"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                className="h-12"
              />
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label htmlFor="headline">Professional Headline</Label>
              <Input
                id="headline"
                placeholder="e.g., Senior Product Designer | 8+ Years Experience"
                value={formData.headline}
                onChange={(e) => updateFormData('headline', e.target.value)}
                className="h-12"
              />
              <p className="text-xs text-muted-foreground">
                This appears at the top of your profile
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell clients about your experience, expertise, and what makes you unique..."
                value={formData.bio}
                onChange={(e) => updateFormData('bio', e.target.value)}
                className="min-h-[120px] resize-none"
              />
              <p className="text-xs text-muted-foreground">
                {formData.bio.length}/500 characters
              </p>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <Label>Skills (up to 10)</Label>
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

              {/* Selected skills */}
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

            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly Rate (USD)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="hourlyRate"
                  type="number"
                  placeholder="100"
                  value={formData.hourlyRate}
                  onChange={(e) => updateFormData('hourlyRate', e.target.value)}
                  className="h-12 pl-10"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                You can set different rates for different roles later
              </p>
            </div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-xl p-6 text-center">
              <div className="w-16 h-16 rounded-full gradient-brand flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Verify Your Email</h3>
              <p className="text-sm text-muted-foreground mb-4">
                We&apos;ve sent a verification link to{' '}
                <span className="font-medium text-foreground">{formData.email || 'your email'}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                For this demo, click Complete to continue
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">Access to premium opportunities</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">Verified badge on your profile</span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">Secure payment protection</span>
              </div>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-6 md:p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg gradient-brand flex items-center justify-center">
            <span className="text-sm font-bold text-white">F</span>
          </div>
          <span className="text-lg font-semibold text-gradient">Freeklix</span>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-6 md:p-8">
        <div className="w-full max-w-md">
          {/* Progress steps */}
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    currentStep >= step.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground'
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-8 md:w-16 h-0.5 mx-1 transition-all ${
                      currentStep > step.id ? 'bg-primary' : 'bg-border'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step title */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6"
          >
            <h1 className="text-2xl font-bold text-foreground">
              {steps[currentStep - 1].title}
            </h1>
            <p className="text-muted-foreground mt-1">
              {currentStep === 1 && 'Let us know who you are'}
              {currentStep === 2 && 'Create your professional profile'}
              {currentStep === 3 && 'Add your skills and set your rate'}
              {currentStep === 4 && 'Verify your account to get started'}
            </p>
          </motion.div>

          {/* Form content */}
          <AnimatePresence mode="wait">
            {renderStepContent()}
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="flex gap-4 mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex-1 h-12"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1 h-12"
            >
              {currentStep === steps.length ? (
                <>
                  Complete
                  <Sparkles className="w-4 h-4 ml-2" />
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
