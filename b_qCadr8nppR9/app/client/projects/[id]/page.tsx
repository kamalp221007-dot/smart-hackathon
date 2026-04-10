"use client"

import { useState, use } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Clock,
  DollarSign,
  Calendar,
  CheckCircle2,
  Circle,
  Play,
  MessageSquare,
  FileText,
  Users,
  Shield,
  Lock,
  MoreVertical,
  ChevronRight,
  Send,
  Loader2,
  PartyPopper,
  Flag
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ReceiptGenerator } from "@/components/dashboard/receipt-generator"
import { CompletionScreen } from "@/components/dashboard/completion-screen"
import { ReportDialog } from "@/components/dashboard/report-dialog"
import { toast } from "sonner"
import { mockProjects } from "@/lib/mock-data"

const statusConfig = {
  pending: { label: "Pending", color: "bg-muted text-muted-foreground" },
  in_progress: { label: "In Progress", color: "bg-amber-500 text-white" },
  review: { label: "In Review", color: "bg-blue-500 text-white" },
  completed: { label: "Completed", color: "bg-emerald-500 text-white" },
  paid: { label: "Paid", color: "bg-emerald-600 text-white" },
}

export default function ClientProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [releasingMilestone, setReleasingMilestone] = useState<string | null>(null)
  const [releasedMilestones, setReleasedMilestones] = useState<string[]>([])
  const [showCompletionScreen, setShowCompletionScreen] = useState(false)
  
  const project = mockProjects.find(p => p.id === id) || mockProjects[0]
  
  // Check if all milestones are completed
  const allMilestonesCompleted = project.milestones.every(
    m => m.status === "completed" || m.status === "paid" || releasedMilestones.includes(m.id)
  )
  
  const completedMilestones = project.milestones.filter(
    m => m.status === "completed" || m.status === "paid"
  ).length
  const progress = project.milestones.length > 0 
    ? (completedMilestones / project.milestones.length) * 100 
    : 0

  const escrowAmount = project.milestones
    .filter(m => m.status === "in_progress" || m.status === "review")
    .reduce((acc, m) => acc + m.amount, 0)

  const handleReleaseFunds = async (milestoneId: string) => {
    setReleasingMilestone(milestoneId)
    await new Promise(resolve => setTimeout(resolve, 1500))
    const newReleasedMilestones = [...releasedMilestones, milestoneId]
    setReleasedMilestones(newReleasedMilestones)
    setReleasingMilestone(null)
    const milestone = project.milestones.find(m => m.id === milestoneId)
    toast.success(`$${milestone?.amount.toLocaleString()} released!`, {
      description: `Payment for "${milestone?.title}" has been sent to ${project.professional?.name}`
    })
    
    // Check if this was the last milestone
    const allCompleted = project.milestones.every(
      m => m.status === "completed" || m.status === "paid" || newReleasedMilestones.includes(m.id)
    )
    if (allCompleted) {
      setTimeout(() => setShowCompletionScreen(true), 1000)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader
        title={project.title}
        subtitle={`Project with ${project.professional?.name || "Unassigned"}`}
        action={
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        }
      />

      <main className="flex-1 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Project Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="overflow-hidden border-0 shadow-lg">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=400&fit=crop"
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-bold text-foreground">{project.title}</h1>
                      <p className="text-muted-foreground">{project.description}</p>
                    </div>
                    <Badge className={statusConfig[project.status as keyof typeof statusConfig]?.color || "bg-muted"}>
                      {statusConfig[project.status as keyof typeof statusConfig]?.label || project.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 rounded-xl bg-muted/50">
                    <DollarSign className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold">${project.budget.amount.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Total Budget</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-emerald-500/10">
                    <Shield className="h-6 w-6 mx-auto mb-2 text-emerald-500" />
                    <p className="text-2xl font-bold">${escrowAmount.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">In Escrow</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted/50">
                    <Clock className="h-6 w-6 mx-auto mb-2 text-info" />
                    <p className="text-2xl font-bold">{completedMilestones}/{project.milestones.length}</p>
                    <p className="text-xs text-muted-foreground">Milestones</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-muted/50">
                    <Calendar className="h-6 w-6 mx-auto mb-2 text-warning" />
                    <p className="text-2xl font-bold">{project.deadline ? new Date(project.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "TBD"}</p>
                    <p className="text-xs text-muted-foreground">Deadline</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Milestones */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    Project Milestones
                  </CardTitle>
                  <CardDescription>Track progress and release payments</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Overall Progress</span>
                      <span className="font-medium">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  {/* Milestone list */}
                  <div className="space-y-3 pt-4">
                    {project.milestones.map((milestone, index) => (
                      <motion.div
                        key={milestone.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-4 rounded-xl border transition-all ${
                          milestone.status === "in_progress" 
                            ? "border-primary/50 bg-primary/5" 
                            : milestone.status === "completed" || milestone.status === "paid" || releasedMilestones.includes(milestone.id)
                            ? "border-emerald-500/50 bg-emerald-500/5"
                            : "border-border"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-full ${
                              milestone.status === "completed" || milestone.status === "paid" || releasedMilestones.includes(milestone.id)
                                ? "bg-emerald-500 text-white"
                                : milestone.status === "in_progress"
                                ? "bg-primary text-white"
                                : "bg-muted"
                            }`}>
                              {milestone.status === "completed" || milestone.status === "paid" || releasedMilestones.includes(milestone.id) ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : milestone.status === "in_progress" ? (
                                <Play className="h-4 w-4" />
                              ) : (
                                <Circle className="h-4 w-4" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-medium">{milestone.title}</h4>
                              <p className="text-sm text-muted-foreground">{milestone.description}</p>
                              {milestone.dueDate && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  Due: {new Date(milestone.dueDate).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <p className="font-semibold">${milestone.amount.toLocaleString()}</p>
                              <Badge variant="outline" className="text-xs">
                                {releasedMilestones.includes(milestone.id) ? "Released" : statusConfig[milestone.status as keyof typeof statusConfig]?.label || milestone.status}
                              </Badge>
                            </div>
                            {(milestone.status === "completed" || milestone.status === "review") && !releasedMilestones.includes(milestone.id) && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                                    <Lock className="h-3.5 w-3.5 mr-1" />
                                    Release
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Release Payment</DialogTitle>
                                    <DialogDescription>
                                      Confirm release of ${milestone.amount.toLocaleString()} for &quot;{milestone.title}&quot;
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                                      <div className="flex items-center gap-3">
                                        <Shield className="h-8 w-8 text-emerald-500" />
                                        <div>
                                          <p className="font-medium">Escrow Protected</p>
                                          <p className="text-sm text-muted-foreground">
                                            Funds will be securely transferred to the professional
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                    <Button 
                                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700"
                                      onClick={() => handleReleaseFunds(milestone.id)}
                                      disabled={releasingMilestone === milestone.id}
                                    >
                                      {releasingMilestone === milestone.id ? (
                                        <>
                                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                          Processing...
                                        </>
                                      ) : (
                                        <>
                                          <Send className="h-4 w-4 mr-2" />
                                          Confirm Release
                                        </>
                                      )}
                                    </Button>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            )}
                            {releasedMilestones.includes(milestone.id) && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="flex items-center gap-1 text-emerald-500"
                              >
                                <PartyPopper className="h-4 w-4" />
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Professional Info */}
              {project.professional && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Working With</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={project.professional.avatar} />
                          <AvatarFallback>
                            {project.professional.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{project.professional.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {project.professional.headline?.split("|")[0].trim()}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1" asChild>
                          <Link href="/client/messages">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Message
                          </Link>
                        </Button>
                        <Button variant="outline" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" className="w-full justify-start" onClick={() => toast.info("Contract view coming soon")}>
                      <FileText className="h-4 w-4 mr-2" />
                      View Contract
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link href="/client/requests">
                        <Users className="h-4 w-4 mr-2" />
                        View Applicants
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full justify-start" asChild>
                      <Link href="/client/payments">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Payment History
                      </Link>
                    </Button>
                    
                    {/* Generate Receipt */}
                    {allMilestonesCompleted && (
                      <ReceiptGenerator
                        receipt={{
                          projectName: project.title,
                          clientName: "You",
                          professionalName: project.professional?.name || "Professional",
                          amountPaid: project.budget.amount,
                          transactionId: `TXN-${project.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
                          paymentMethod: "Visa •••• 4242",
                          dateTime: new Date().toLocaleString(),
                          completionStatus: "completed",
                          milestones: project.milestones.map(m => ({
                            title: m.title,
                            amount: m.amount
                          }))
                        }}
                        trigger={
                          <Button variant="outline" className="w-full justify-start">
                            <FileText className="h-4 w-4 mr-2" />
                            Download Receipt
                          </Button>
                        }
                      />
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Report Issue */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="border-destructive/20">
                  <CardContent className="p-4">
                    <ReportDialog
                      projectId={project.id}
                      projectName={project.title}
                      reportedParty={project.professional?.name}
                      userType="client"
                      trigger={
                        <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive">
                          <Flag className="h-4 w-4 mr-2" />
                          Report an Issue
                        </Button>
                      }
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Completion Screen */}
        <CompletionScreen
          isOpen={showCompletionScreen}
          onClose={() => setShowCompletionScreen(false)}
          userType="client"
          projectName={project.title}
          professionalName={project.professional?.name}
          amount={project.budget.amount}
          onDownloadReceipt={() => toast.success("Receipt downloaded!")}
          onViewProject={() => router.push("/client/projects")}
        />
      </main>
    </div>
  )
}
