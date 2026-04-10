"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  DollarSign, 
  Building2, 
  Briefcase,
  Star,
  ChevronDown,
  Send,
  Eye,
  Bookmark,
  BookmarkCheck,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { mockOpportunities } from "@/lib/mock-data"
import { toast } from "sonner"

export default function OpportunitiesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedBudget, setSelectedBudget] = useState("all")
  const [savedOpportunities, setSavedOpportunities] = useState<string[]>([])
  const [selectedOpportunity, setSelectedOpportunity] = useState<typeof mockOpportunities[0] | null>(null)
  const [applicationMessage, setApplicationMessage] = useState("")
  const [isApplying, setIsApplying] = useState(false)

  const filteredOpportunities = mockOpportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         opp.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesSearch
  })

  const toggleSave = (id: string) => {
    setSavedOpportunities(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const handleApply = async () => {
    if (!applicationMessage.trim()) {
      toast.error("Please enter a cover letter")
      return
    }
    setIsApplying(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsApplying(false)
    setSelectedOpportunity(null)
    setApplicationMessage("")
    toast.success("Application submitted successfully!", {
      description: "The client will review your application and get back to you."
    })
  }

  const categories = ["all", "Development", "Design", "Marketing", "Writing", "Data Science"]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Opportunities</h1>
          <p className="text-muted-foreground">
            Discover projects that match your skills
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="h-3 w-3" />
            AI Matched
          </Badge>
          <span className="text-sm text-muted-foreground">
            {filteredOpportunities.length} opportunities found
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search opportunities, skills, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>
                      {cat === "all" ? "All Categories" : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedBudget} onValueChange={setSelectedBudget}>
                <SelectTrigger className="w-[140px]">
                  <DollarSign className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Budget</SelectItem>
                  <SelectItem value="low">Under $1,000</SelectItem>
                  <SelectItem value="mid">$1,000 - $5,000</SelectItem>
                  <SelectItem value="high">$5,000+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Opportunities Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredOpportunities.map((opportunity, index) => (
            <motion.div
              key={opportunity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="glass-card h-full transition-all hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 space-y-1">
                      <CardTitle className="text-base font-semibold leading-tight line-clamp-2">
                        {opportunity.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>{typeof opportunity.client === 'object' ? opportunity.client.name : opportunity.client}</span>
                        {opportunity.client && typeof opportunity.client === 'object' && opportunity.client.isVerified && (
                          <span className="flex items-center gap-0.5">
                            <Star className="h-3 w-3 fill-warning text-warning" />
                            5.0
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0"
                      onClick={() => toggleSave(opportunity.id)}
                    >
                      {savedOpportunities.includes(opportunity.id) ? (
                        <BookmarkCheck className="h-4 w-4 text-primary" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {opportunity.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5">
                    {opportunity.skills.slice(0, 3).map(skill => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {opportunity.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{opportunity.skills.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3.5 w-3.5" />
                        {typeof opportunity.budget === 'object' 
                          ? `$${opportunity.budget.amount.toLocaleString()}${opportunity.budget.type === 'hourly' ? '/hr' : ''}`
                          : opportunity.budget}
                      </span>
                      {opportunity.deadline && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {new Date(opportunity.deadline).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => setSelectedOpportunity(opportunity)}
                        >
                          <Eye className="mr-1.5 h-3.5 w-3.5" />
                          View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{opportunity.title}</DialogTitle>
                          <DialogDescription>
                            Posted by {typeof opportunity.client === 'object' ? opportunity.client.name : opportunity.client}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div>
                            <h4 className="font-medium mb-2">Project Description</h4>
                            <p className="text-sm text-muted-foreground">
                              {opportunity.description}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2">Required Skills</h4>
                            <div className="flex flex-wrap gap-2">
                              {opportunity.skills.map(skill => (
                                <Badge key={skill} variant="secondary">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="glass-subtle rounded-lg p-3 text-center">
                              <DollarSign className="h-5 w-5 mx-auto mb-1 text-success" />
                              <p className="text-sm font-medium">
                                {typeof opportunity.budget === 'object' 
                                  ? `$${opportunity.budget.amount.toLocaleString()}${opportunity.budget.type === 'hourly' ? '/hr' : ''}`
                                  : opportunity.budget}
                              </p>
                              <p className="text-xs text-muted-foreground">Budget</p>
                            </div>
                            <div className="glass-subtle rounded-lg p-3 text-center">
                              <Clock className="h-5 w-5 mx-auto mb-1 text-info" />
                              <p className="text-sm font-medium">{opportunity.deadline ? new Date(opportunity.deadline).toLocaleDateString() : 'Flexible'}</p>
                              <p className="text-xs text-muted-foreground">Deadline</p>
                            </div>
                            <div className="glass-subtle rounded-lg p-3 text-center">
                              <Briefcase className="h-5 w-5 mx-auto mb-1 text-warning" />
                              <p className="text-sm font-medium">{opportunity.applicantCount}</p>
                              <p className="text-xs text-muted-foreground">Applicants</p>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="flex-1">
                          <Send className="mr-1.5 h-3.5 w-3.5" />
                          Apply
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Apply to Project</DialogTitle>
                          <DialogDescription>
                            Send your application for &ldquo;{opportunity.title}&rdquo;
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div>
                            <label className="text-sm font-medium mb-2 block">
                              Cover Letter
                            </label>
                            <Textarea
                              placeholder="Explain why you're the perfect fit for this project..."
                              value={applicationMessage}
                              onChange={(e) => setApplicationMessage(e.target.value)}
                              rows={5}
                            />
                          </div>
                          <div className="glass-subtle rounded-lg p-3">
                            <p className="text-xs text-muted-foreground">
                              Your profile, portfolio, and verified credentials will be shared with the client.
                            </p>
                          </div>
                          <Button 
                            className="w-full" 
                            onClick={handleApply}
                            disabled={isApplying || !applicationMessage.trim()}
                          >
                            {isApplying ? (
                              <>
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                  className="mr-2"
                                >
                                  <Sparkles className="h-4 w-4" />
                                </motion.div>
                                Sending Application...
                              </>
                            ) : (
                              <>
                                <Send className="mr-2 h-4 w-4" />
                                Submit Application
                              </>
                            )}
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

  {/* Posted Time */}
  <p className="text-xs text-muted-foreground text-center pt-1">
  Posted {opportunity.postedAt instanceof Date ? opportunity.postedAt.toLocaleDateString() : String(opportunity.postedAt)}
  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredOpportunities.length === 0 && (
        <Card className="glass-card">
          <CardContent className="py-12 text-center">
            <Briefcase className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <h3 className="text-lg font-medium mb-2">No opportunities found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find more opportunities.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
