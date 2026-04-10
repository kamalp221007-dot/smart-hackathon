"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Building2, 
  Star, 
  Clock, 
  CheckCircle2,
  XCircle,
  DollarSign,
  Eye,
  Send,
  Inbox,
  ArrowRight,
  Calendar,
  Loader2,
  PartyPopper
} from "lucide-react"
import { Button } from "@/components/ui/button"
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
import { toast } from "sonner"

const initialIncomingRequests = [
  {
    id: "1",
    clientName: "TechStart Inc",
    clientAvatar: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    projectTitle: "E-Commerce Platform Development",
    budget: "$5,000 - $8,000",
    duration: "2-3 months",
    description: "We are looking for an experienced developer to build a modern e-commerce platform with React and Node.js.",
    status: "pending",
    receivedAt: "2 hours ago"
  },
  {
    id: "2",
    clientName: "GreenLeaf Co",
    clientAvatar: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=100&h=100&fit=crop",
    projectTitle: "Brand Identity Design",
    budget: "$2,000 - $3,000",
    duration: "2-3 weeks",
    description: "Need a complete brand identity including logo, color palette, and brand guidelines.",
    status: "pending",
    receivedAt: "1 day ago"
  }
]

const initialOutgoingApplications = [
  {
    id: "1",
    clientName: "DataFlow",
    clientAvatar: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop",
    projectTitle: "Dashboard Analytics Platform",
    budget: "$8,000 - $12,000",
    status: "under_review",
    appliedAt: "3 days ago"
  },
  {
    id: "2",
    clientName: "FoodieApp",
    clientAvatar: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&h=100&fit=crop",
    projectTitle: "Mobile App UI Redesign",
    budget: "$3,000 - $5,000",
    status: "accepted",
    appliedAt: "1 week ago"
  },
  {
    id: "3",
    clientName: "CloudSync",
    clientAvatar: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&h=100&fit=crop",
    projectTitle: "API Integration Service",
    budget: "$4,000 - $6,000",
    status: "rejected",
    appliedAt: "2 weeks ago"
  }
]

export default function ProfessionalRequestsPage() {
  const router = useRouter()
  const [requests, setRequests] = useState(initialIncomingRequests)
  const [outgoingApplications, setOutgoingApplications] = useState(initialOutgoingApplications)
  const [processingId, setProcessingId] = useState<string | null>(null)
  const [actionType, setActionType] = useState<"accept" | "decline" | null>(null)
  const [showSuccess, setShowSuccess] = useState<string | null>(null)

  const handleAccept = useCallback(async (id: string) => {
    setProcessingId(id)
    setActionType("accept")
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200))
    
    const request = requests.find(r => r.id === id)
    setShowSuccess(id)
    
    toast.success("Project accepted!", {
      description: `You've accepted "${request?.projectTitle}". Check your projects for details.`
    })
    
    // Wait for success animation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Remove from list and redirect
    setRequests(prev => prev.filter(r => r.id !== id))
    setProcessingId(null)
    setActionType(null)
    setShowSuccess(null)
    
    // In a real app, redirect to project page
    router.push("/professional/projects")
  }, [router, requests])

  const handleDecline = useCallback(async (id: string) => {
    setProcessingId(id)
    setActionType("decline")
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const request = requests.find(r => r.id === id)
    toast.info(`Declined invitation from ${request?.clientName}`)
    
    // Remove from list with animation
    setRequests(prev => prev.filter(r => r.id !== id))
    setProcessingId(null)
    setActionType(null)
  }, [requests])
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Requests</h1>
          <p className="text-muted-foreground">
            Manage incoming invitations and track your applications
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <Inbox className="h-3 w-3" />
            {requests.filter(r => r.status === "pending").length} new invites
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="incoming" className="space-y-6">
        <TabsList className="glass">
          <TabsTrigger value="incoming" className="gap-2">
            <Inbox className="h-4 w-4" />
            Incoming ({requests.length})
          </TabsTrigger>
          <TabsTrigger value="outgoing" className="gap-2">
            <Send className="h-4 w-4" />
            My Applications ({outgoingApplications.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="incoming" className="space-y-4">
          <AnimatePresence mode="popLayout">
            {requests.map((request, index) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="glass-card hover:shadow-lg hover:shadow-primary/5 transition-all">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      {/* Client Info */}
                      <div className="flex items-center gap-4 md:w-48 shrink-0">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={request.clientAvatar} />
                          <AvatarFallback>{request.clientName[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{request.clientName}</p>
                          <p className="text-xs text-muted-foreground">{request.receivedAt}</p>
                        </div>
                      </div>

                      {/* Project Details */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="font-semibold">{request.projectTitle}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {request.description}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <span className="flex items-center gap-1 text-success">
                            <DollarSign className="h-4 w-4" />
                            {request.budget}
                          </span>
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {request.duration}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 shrink-0">
                        {showSuccess === request.id ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-600 rounded-lg"
                          >
                            <motion.div
                              animate={{ rotate: [0, 15, -15, 0] }}
                              transition={{ repeat: 2, duration: 0.4 }}
                            >
                              <PartyPopper className="h-5 w-5" />
                            </motion.div>
                            <span className="font-medium">Accepted!</span>
                          </motion.div>
                        ) : (
                          <>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" size="sm" disabled={processingId === request.id}>
                                  <Eye className="h-4 w-4 mr-1" />
                                  Details
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>{request.projectTitle}</DialogTitle>
                                  <DialogDescription>
                                    Invitation from {request.clientName}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                  <div className="flex items-center gap-4">
                                    <Avatar className="h-14 w-14">
                                      <AvatarImage src={request.clientAvatar} />
                                      <AvatarFallback>{request.clientName[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <p className="font-medium">{request.clientName}</p>
                                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                        <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                                        4.8 rating
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-medium mb-2">Project Description</h4>
                                    <p className="text-sm text-muted-foreground">
                                      {request.description}
                                    </p>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="glass-subtle rounded-lg p-3 text-center">
                                      <DollarSign className="h-5 w-5 mx-auto mb-1 text-success" />
                                      <p className="text-sm font-medium">{request.budget}</p>
                                      <p className="text-xs text-muted-foreground">Budget</p>
                                    </div>
                                    <div className="glass-subtle rounded-lg p-3 text-center">
                                      <Calendar className="h-5 w-5 mx-auto mb-1 text-info" />
                                      <p className="text-sm font-medium">{request.duration}</p>
                                      <p className="text-xs text-muted-foreground">Duration</p>
                                    </div>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-destructive hover:bg-destructive/10 hover:border-destructive/50"
                                onClick={() => handleDecline(request.id)}
                                disabled={processingId === request.id}
                              >
                                {processingId === request.id && actionType === "decline" ? (
                                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                ) : (
                                  <XCircle className="h-4 w-4 mr-1" />
                                )}
                                Decline
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                              <Button 
                                size="sm"
                                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/25"
                                onClick={() => handleAccept(request.id)}
                                disabled={processingId === request.id}
                              >
                                {processingId === request.id && actionType === "accept" ? (
                                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-4 w-4 mr-1" />
                                )}
                                Accept
                              </Button>
                            </motion.div>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {requests.length === 0 && (
            <Card className="glass-card">
              <CardContent className="py-12 text-center">
                <Inbox className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium mb-2">No incoming requests</h3>
                <p className="text-muted-foreground">
                  When clients invite you to their projects, they will appear here.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="outgoing" className="space-y-4">
          <div className="grid gap-4">
            {outgoingApplications.map((application, index) => (
              <motion.div
                key={application.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={application.clientAvatar} />
                          <AvatarFallback>{application.clientName[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-medium">{application.projectTitle}</h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span>{application.clientName}</span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-3.5 w-3.5" />
                              {application.budget}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <Badge variant={
                            application.status === "accepted" ? "default" :
                            application.status === "under_review" ? "secondary" : "destructive"
                          }>
                            {application.status === "under_review" ? "Under Review" :
                             application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            Applied {application.appliedAt}
                          </p>
                        </div>
                        {application.status === "accepted" && (
                          <Button size="sm" onClick={() => {
                            toast.success("Starting project...")
                            router.push("/professional/projects")
                          }}>
                            Start Project
                            <ArrowRight className="h-4 w-4 ml-1" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
