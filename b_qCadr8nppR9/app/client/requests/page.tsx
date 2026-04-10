"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Users, 
  Star, 
  MapPin, 
  Clock, 
  CheckCircle2,
  XCircle,
  MessageSquare,
  Eye,
  Briefcase,
  GraduationCap,
  Award,
  ChevronRight,
  Search,
  Filter,
  Loader2,
  PartyPopper
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { mockApplicants } from "@/lib/mock-data"
import { toast } from "sonner"

export default function RequestsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedApplicant, setSelectedApplicant] = useState<typeof mockApplicants[0] | null>(null)
  const [applicants, setApplicants] = useState(mockApplicants)
  const [processingId, setProcessingId] = useState<string | null>(null)
  const [actionType, setActionType] = useState<"accept" | "reject" | null>(null)
  const [showSuccess, setShowSuccess] = useState<string | null>(null)

  const handleAccept = useCallback(async (id: string) => {
    setProcessingId(id)
    setActionType("accept")
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    setShowSuccess(id)
    
    // Update applicant status
    const applicant = applicants.find(a => a.id === id)
    setApplicants(prev => prev.map(a => 
      a.id === id ? { ...a, status: "accepted" } : a
    ))
    
    toast.success(`${applicant?.name} has been hired!`, {
      description: "They have been notified and can now start working on your project."
    })
    
    // Wait for success animation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setProcessingId(null)
    setActionType(null)
    setShowSuccess(null)
  }, [applicants])

  const handleReject = useCallback(async (id: string) => {
    setProcessingId(id)
    setActionType("reject")
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Update applicant status
    const applicant = applicants.find(a => a.id === id)
    setApplicants(prev => prev.map(a => 
      a.id === id ? { ...a, status: "rejected" } : a
    ))
    
    toast.info(`${applicant?.name}'s application has been rejected`)
    
    setProcessingId(null)
    setActionType(null)
  }, [applicants])

  const filteredApplicants = applicants.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.role.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const pendingApplicants = filteredApplicants.filter(a => a.status === "pending")
  const acceptedApplicants = filteredApplicants.filter(a => a.status === "accepted")
  const rejectedApplicants = filteredApplicants.filter(a => a.status === "rejected")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Requests & Applicants</h1>
          <p className="text-muted-foreground">
            Review and manage applications for your projects
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <Users className="h-3 w-3" />
            {pendingApplicants.length} pending
          </Badge>
        </div>
      </div>

      {/* Search */}
      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search applicants by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="glass">
          <TabsTrigger value="pending" className="gap-2">
            <Clock className="h-4 w-4" />
            Pending ({pendingApplicants.length})
          </TabsTrigger>
          <TabsTrigger value="accepted" className="gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Accepted ({acceptedApplicants.length})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="gap-2">
            <XCircle className="h-4 w-4" />
            Rejected ({rejectedApplicants.length})
          </TabsTrigger>
        </TabsList>

        {[
          { key: "pending", data: pendingApplicants },
          { key: "accepted", data: acceptedApplicants },
          { key: "rejected", data: rejectedApplicants }
        ].map(({ key, data }) => (
          <TabsContent key={key} value={key} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {data.map((applicant, index) => (
                  <motion.div
                    key={applicant.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="glass-card h-full hover:shadow-lg hover:shadow-primary/5 transition-all hover:-translate-y-1">
                      <CardContent className="p-6">
                        {/* Header */}
                        <div className="flex items-start gap-4 mb-4">
                          <Avatar className="h-14 w-14">
                            <AvatarImage src={applicant.avatar} />
                            <AvatarFallback>{applicant.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold truncate">{applicant.name}</h3>
                            <p className="text-sm text-muted-foreground">{applicant.role}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                              <span className="text-sm font-medium">{applicant.rating}</span>
                              <span className="text-xs text-muted-foreground">
                                ({applicant.reviewCount} reviews)
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Project Applied */}
                        <div className="glass-subtle rounded-lg p-3 mb-4">
                          <p className="text-xs text-muted-foreground mb-1">Applied for</p>
                          <p className="text-sm font-medium">{applicant.projectName}</p>
                        </div>

                        {/* Skills */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {applicant.skills.slice(0, 3).map(skill => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {applicant.skills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{applicant.skills.length - 3}
                            </Badge>
                          )}
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-3.5 w-3.5" />
                            {applicant.experience}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {applicant.location}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          {showSuccess === applicant.id ? (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-600 rounded-lg w-full justify-center"
                            >
                              <motion.div
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ repeat: 2, duration: 0.4 }}
                              >
                                <PartyPopper className="h-4 w-4" />
                              </motion.div>
                              <span className="font-medium text-sm">Hired!</span>
                            </motion.div>
                          ) : (
                            <>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    className="flex-1"
                                    onClick={() => setSelectedApplicant(applicant)}
                                    disabled={processingId === applicant.id}
                                  >
                                    <Eye className="h-3.5 w-3.5 mr-1" />
                                    Profile
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Applicant Profile</DialogTitle>
                                    <DialogDescription>
                                      Review {applicant.name}&apos;s qualifications
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-6 py-4">
                                    {/* Profile Header */}
                                    <div className="flex items-start gap-4">
                                      <Avatar className="h-20 w-20">
                                        <AvatarImage src={applicant.avatar} />
                                        <AvatarFallback>{applicant.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <h3 className="text-xl font-semibold">{applicant.name}</h3>
                                        <p className="text-muted-foreground">{applicant.role}</p>
                                        <div className="flex items-center gap-4 mt-2">
                                          <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4 fill-warning text-warning" />
                                            <span className="font-medium">{applicant.rating}</span>
                                          </div>
                                          <span className="text-sm text-muted-foreground">
                                            {applicant.experience} experience
                                          </span>
                                        </div>
                                      </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="grid grid-cols-3 gap-4">
                                      <div className="glass-subtle rounded-lg p-3 text-center">
                                        <Briefcase className="h-5 w-5 mx-auto mb-1 text-primary" />
                                        <p className="text-sm font-medium">{applicant.projectsCompleted}</p>
                                        <p className="text-xs text-muted-foreground">Projects</p>
                                      </div>
                                      <div className="glass-subtle rounded-lg p-3 text-center">
                                        <GraduationCap className="h-5 w-5 mx-auto mb-1 text-info" />
                                        <p className="text-sm font-medium">{applicant.certifications}</p>
                                        <p className="text-xs text-muted-foreground">Certifications</p>
                                      </div>
                                      <div className="glass-subtle rounded-lg p-3 text-center">
                                        <Award className="h-5 w-5 mx-auto mb-1 text-warning" />
                                        <p className="text-sm font-medium">{applicant.badges}</p>
                                        <p className="text-xs text-muted-foreground">Badges</p>
                                      </div>
                                    </div>

                                    {/* Skills */}
                                    <div>
                                      <h4 className="font-medium mb-2">Skills</h4>
                                      <div className="flex flex-wrap gap-2">
                                        {applicant.skills.map(skill => (
                                          <Badge key={skill} variant="secondary">
                                            {skill}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Bio */}
                                    <div>
                                      <h4 className="font-medium mb-2">About</h4>
                                      <p className="text-sm text-muted-foreground">
                                        {applicant.bio}
                                      </p>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                              {key === "pending" && (
                                <>
                                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="text-destructive hover:bg-destructive/10 hover:border-destructive/50"
                                      onClick={() => handleReject(applicant.id)}
                                      disabled={processingId === applicant.id}
                                    >
                                      {processingId === applicant.id && actionType === "reject" ? (
                                        <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                                      ) : (
                                        <XCircle className="h-3.5 w-3.5 mr-1" />
                                      )}
                                      Reject
                                    </Button>
                                  </motion.div>
                                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button 
                                      size="sm"
                                      className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/25"
                                      onClick={() => handleAccept(applicant.id)}
                                      disabled={processingId === applicant.id}
                                    >
                                      {processingId === applicant.id && actionType === "accept" ? (
                                        <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                                      ) : (
                                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                                      )}
                                      Accept
                                    </Button>
                                  </motion.div>
                                </>
                              )}
                            </>
                          )}
                        </div>

                        {/* Applied Time */}
                        <p className="text-xs text-muted-foreground text-center mt-3">
                          Applied {applicant.appliedAt}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {data.length === 0 && (
              <Card className="glass-card">
                <CardContent className="py-12 text-center">
                  <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-lg font-medium mb-2">No {key} applicants</h3>
                  <p className="text-muted-foreground">
                    {key === "pending" 
                      ? "No applications are waiting for your review."
                      : `You haven&apos;t ${key} any applicants yet.`
                    }
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
