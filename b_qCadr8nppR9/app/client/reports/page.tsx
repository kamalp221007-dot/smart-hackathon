"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  AlertTriangle, 
  FileText, 
  Upload, 
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

const existingReports = [
  { id: "1", project: "E-Commerce Platform", type: "Incomplete Work", status: "resolved", date: "Mar 15, 2026" },
  { id: "2", project: "Mobile App UI", type: "Payment Dispute", status: "under_review", date: "Mar 28, 2026" },
]

const issueTypes = [
  "Fraud",
  "Non-payment",
  "Misconduct",
  "Incomplete Work",
  "Payment Dispute",
  "Quality Issues",
  "Communication Problems",
  "Other"
]

export default function ReportsPage() {
  const [selectedProject, setSelectedProject] = useState("")
  const [issueType, setIssueType] = useState("")
  const [description, setDescription] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-success" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Report Submitted</h2>
          <p className="text-muted-foreground mb-6">
            We have received your report and will review it within 24-48 hours. You will be notified of any updates.
          </p>
          <Button onClick={() => setSubmitted(false)}>
            Submit Another Report
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Disputes</h1>
        <p className="text-muted-foreground">
          Submit and track your reports or disputes
        </p>
      </div>

      <Tabs defaultValue="new" className="space-y-6">
        <TabsList className="glass">
          <TabsTrigger value="new">New Report</TabsTrigger>
          <TabsTrigger value="history">Report History</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <CardTitle>Submit a Report</CardTitle>
              </div>
              <CardDescription>
                Report issues with projects, professionals, or payments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Select Project */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Project/Receipt</label>
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a project or transaction" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="proj-1">E-Commerce Platform - TechStart Inc</SelectItem>
                    <SelectItem value="proj-2">Mobile App UI - FoodieApp</SelectItem>
                    <SelectItem value="proj-3">Brand Identity - GreenLeaf Co</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Issue Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Issue Type</label>
                <Select value={issueType} onValueChange={setIssueType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of issue" />
                  </SelectTrigger>
                  <SelectContent>
                    {issueTypes.map(type => (
                      <SelectItem key={type} value={type.toLowerCase().replace(" ", "_")}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  placeholder="Please describe the issue in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                />
              </div>

              {/* Upload Proof */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Upload Evidence (Optional)</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Drag and drop files here, or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Supports images, PDFs, and documents
                  </p>
                </div>
              </div>

              {/* Warning */}
              <div className="glass-subtle rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <p className="font-medium">Important Notice</p>
                    <p className="text-sm text-muted-foreground">
                      Filing false reports may result in account suspension. Please ensure all information provided is accurate and truthful.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <Button 
                className="w-full" 
                onClick={handleSubmit}
                disabled={!selectedProject || !issueType || !description || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Clock className="h-4 w-4" />
                    </motion.div>
                    Submitting Report...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Report
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Report History</CardTitle>
              <CardDescription>Track the status of your submitted reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {existingReports.map((report, index) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-lg glass-subtle hover:bg-accent/5 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        report.status === "resolved" 
                          ? "bg-success/10" 
                          : report.status === "under_review"
                          ? "bg-warning/10"
                          : "bg-destructive/10"
                      }`}>
                        {report.status === "resolved" ? (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        ) : report.status === "under_review" ? (
                          <Clock className="h-5 w-5 text-warning" />
                        ) : (
                          <XCircle className="h-5 w-5 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{report.project}</p>
                        <p className="text-sm text-muted-foreground">{report.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <Badge variant={
                          report.status === "resolved" ? "default" :
                          report.status === "under_review" ? "secondary" : "destructive"
                        }>
                          {report.status === "under_review" ? "Under Review" : 
                           report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{report.date}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
