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
  Send,
  Loader2,
  Upload,
  PartyPopper,
  Flag
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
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

export default function ProfessionalProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [submittingMilestone, setSubmittingMilestone] = useState<string | null>(null)
  const [submittedMilestones, setSubmittedMilestones] = useState<string[]>([])
  const [submissionNote, setSubmissionNote] = useState("")
  const [showCompletionScreen, setShowCompletionScreen] = useState(false)
  
  const project = mockProjects.find(p => p.id === id) || mockProjects[0]
  
  // Check if all milestones are completed/paid
  const allMilestonesCompleted = project.milestones.every(
    m => m.status === "completed" || m.status === "paid"
  )
  
  const completedMilestones = project.milestones.filter(
    m => m.status === "completed" || m.status === "paid"
  ).length
  const progress = project.milestones.length > 0 
    ? (completedMilestones / project.milestones.length) * 100 
    : 0

  const pendingPayment = project.milestones
    .filter(m => m.status === "completed" || m.status === "review")
    .reduce((acc, m) => acc + m.amount, 0)

  const handleSubmitMilestone = async (milestoneId: string) => {
    setSubmittingMilestone(milestoneId)
    await new Promise(resolve => setTimeout(resolve, 1500))
    const newSubmittedMilestones = [...submittedMilestones, milestoneId]
    setSubmittedMilestones(newSubmittedMilestones)
    setSubmittingMilestone(null)
    const milestone = project.milestones.find(m => m.id === milestoneId)
    toast.success(`"${milestone?.title}" submitted for review!`, {
      description: `$${milestone?.amount.toLocaleString()} will be released upon client approval.`
    })
    setSubmissionNote("")
    
    // Check if all milestones are now submitted
    const allSubmitted = project.milestones.every(
      m => m.status === "completed" || m.status === "paid" || newSubmittedMilestones.includes(m.id)
    )
    if (allSubmitted) {
      setTimeout(() => setShowCompletionScreen(true), 1500)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader
        title={project.title}
        subtitle={`Project with ${project.client?.name || "Client"}`}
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
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=400&fit=crop"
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
                    <p className="text-xs text-muted-foreground">Total Value</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-emerald-500/10">
                    <Shield className="h-6 w-6 mx-auto mb-2 text-emerald-500" />
                    <p className="text-2xl font-bold">${pendingPayment.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Pending Release</p>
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
                  <CardDescription>Complete milestones to receive payments</CardDescription>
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
                            : milestone.status === "completed" || milestone.status === "paid" || submittedMilestones.includes(milestone.id)
                            ? "border-emerald-500/50 bg-emerald-500/5"
                            : "border-border"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-full ${
                              milestone.status === "completed" || milestone.status === "paid"
                                ? "bg-emerald-500 text-white"
                                : milestone.status === "in_progress"
                                ? "bg-primary text-white"
                                : submittedMilestones.includes(milestone.id)
                                ? "bg-blue-500 text-white"
                                : "bg-muted"
                            }`}>
                              {milestone.status === "completed" || milestone.status === "paid" ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : milestone.status === "in_progress" ? (
                                <Play className="h-4 w-4" />
                              ) : submittedMilestones.includes(milestone.id) ? (
                                <Clock className="h-4 w-4" />
                              ) : (
                                <Circle className="h-4 w-4" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-medium">{milestone.title}</h4>
                              <p className="text-sm text-muted-foreground">{milestone.description}</p>
                              {milestone.deliverables && milestone.deliverables.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {milestone.deliverables.map((d, i) => (
                                    <Badge key={i} variant="outline" className="text-xs">
                                      {d}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              {milestone.dueDate && (
                                <p className="text-xs text-muted-foreground mt-2">
                                  Due: {new Date(milestone.dueDate).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="text-right">
                              <p className="font-semibold">${milestone.amount.toLocaleString()}</p>
                              <Badge variant="outline" className="text-xs">
                                {submittedMilestones.includes(milestone.id) 
                                  ? "Submitted" 
                                  : statusConfig[milestone.status as keyof typeof statusConfig]?.label || milestone.status}
                              </Badge>
                            </div>
                            {milestone.status === "in_progress" && !submittedMilestones.includes(milestone.id) && (
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700">
                                    <Upload className="h-3.5 w-3.5 mr-1" />
                                    Submit
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Submit Milestone</DialogTitle>
                                    <DialogDescription>
                                      Submit &quot;{milestone.title}&quot; for client review
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                                      <div className="flex items-center gap-3">
                                        <Shield className="h-8 w-8 text-violet-500" />
                                        <div>
                                          <p className="font-medium">Escrow Protected</p>
                                          <p className="text-sm text-muted-foreground">
                                            ${milestone.amount.toLocaleString()} will be released upon approval
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium mb-2 block">
                                        Submission Notes (Optional)
                                      </label>
                                      <Textarea
                                        placeholder="Add any notes about your delivery..."
                                        value={submissionNote}
                                        onChange={(e) => setSubmissionNote(e.target.value)}
                                        rows={3}
                                      />
                                    </div>
                                    <Button 
                                      className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700"
                                      onClick={() => handleSubmitMilestone(milestone.id)}
                                      disabled={submittingMilestone === milestone.id}
                                    >
                                      {submittingMilestone === milestone.id ? (
                                        <>
                                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                          Submitting...
                                        </>
                                      ) : (
                                        <>
                                          <Send className="h-4 w-4 mr-2" />
                                          Submit for Review
                                        </>
                                      )}
                                    </Button>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            )}
                            {submittedMilestones.includes(milestone.id) && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="flex items-center gap-1 text-blue-500"
                              >
                                <Clock className="h-4 w-4" />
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
              {/* Client Info */}
              {project.client && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Client</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3 mb-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={project.client.avatar} />
                          <AvatarFallback>
                            {project.client.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{project.client.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {project.client.companyName}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1" asChild>
                          <Link href="/professional/messages">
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

              {/* Earnings Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-background">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Lock className="h-4 w-4 text-emerald-500" />
                      Earnings Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Value</span>
                      <span className="font-medium">${project.budget.amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Pending Release</span>
                      <span className="font-medium text-emerald-500">${pendingPayment.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Remaining</span>
                      <span className="font-medium">${(project.budget.amount - pendingPayment).toLocaleString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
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
                      <Link href="/professional/earnings">
                        <DollarSign className="h-4 w-4 mr-2" />
                        View Earnings
                      </Link>
                    </Button>
                    
                    {/* Generate Receipt */}
                    {allMilestonesCompleted && (
                      <ReceiptGenerator
                        receipt={{
                          projectName: project.title,
                          clientName: project.client?.name || "Client",
                          professionalName: "You",
                          amountPaid: project.budget.amount,
                          transactionId: `TXN-${project.id.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
                          paymentMethod: "Direct Deposit",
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
                transition={{ delay: 0.5 }}
              >
                <Card className="border-destructive/20">
                  <CardContent className="p-4">
                    <ReportDialog
                      projectId={project.id}
                      projectName={project.title}
                      reportedParty={project.client?.name}
                      userType="professional"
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
          userType="professional"
          projectName={project.title}
          clientName={project.client?.name}
          amount={project.budget.amount}
          onDownloadReceipt={() => toast.success("Receipt downloaded!")}
          onViewProject={() => router.push("/professional/projects")}
        />
      </main>
    </div>
  )
}
