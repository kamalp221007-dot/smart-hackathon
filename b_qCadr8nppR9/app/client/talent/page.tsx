'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Briefcase, 
  Clock,
  CheckCircle,
  Award,
  ChevronDown,
  Heart,
  MessageSquare,
  ExternalLink,
  Loader2,
  Send
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { DashboardHeader } from '@/components/dashboard/dashboard-header'
import { toast } from 'sonner'

const mockProfessionals = [
  {
    id: '1',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'Product Designer',
    rating: 4.9,
    reviewCount: 47,
    hourlyRate: 85,
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'Design Systems', 'User Research'],
    location: 'San Francisco, CA',
    availability: 'Available',
    completedProjects: 52,
    bio: 'I specialize in creating intuitive, user-centered designs for SaaS products. 8+ years of experience working with startups and enterprises.',
    isVerified: true,
    badges: ['Top Rated', 'Rising Star'],
  },
  {
    id: '2',
    name: 'Maya Johnson',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    role: 'Full-Stack Developer',
    rating: 4.8,
    reviewCount: 35,
    hourlyRate: 95,
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    location: 'Austin, TX',
    availability: 'Available',
    completedProjects: 38,
    bio: 'Building scalable web applications with modern technologies. I focus on clean code, performance, and maintainability.',
    isVerified: true,
    badges: ['Expert'],
  },
  {
    id: '3',
    name: 'Jordan Lee',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Backend Developer',
    rating: 4.7,
    reviewCount: 28,
    hourlyRate: 80,
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
    location: 'Seattle, WA',
    availability: 'Limited',
    completedProjects: 28,
    bio: 'Backend engineer passionate about building robust and scalable systems. Expert in Python and cloud technologies.',
    isVerified: true,
    badges: [],
  },
  {
    id: '4',
    name: 'Sam Chen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'Mobile Developer',
    rating: 4.6,
    reviewCount: 22,
    hourlyRate: 90,
    skills: ['React Native', 'Swift', 'Kotlin', 'Firebase', 'App Store'],
    location: 'New York, NY',
    availability: 'Available',
    completedProjects: 18,
    bio: 'Mobile developer with expertise in cross-platform development. I build beautiful, performant apps for iOS and Android.',
    isVerified: false,
    badges: ['Rising Star'],
  },
  {
    id: '5',
    name: 'Taylor Kim',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    role: 'DevOps Engineer',
    rating: 4.9,
    reviewCount: 31,
    hourlyRate: 100,
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
    location: 'Portland, OR',
    availability: 'Available',
    completedProjects: 45,
    bio: 'DevOps specialist helping teams ship faster with reliable infrastructure. AWS certified solutions architect.',
    isVerified: true,
    badges: ['Expert', 'Top Rated'],
  },
  {
    id: '6',
    name: 'Morgan Davis',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'Data Scientist',
    rating: 4.8,
    reviewCount: 19,
    hourlyRate: 110,
    skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Analysis', 'SQL'],
    location: 'Boston, MA',
    availability: 'Limited',
    completedProjects: 24,
    bio: 'Data scientist with a passion for turning data into actionable insights. PhD in Computer Science.',
    isVerified: true,
    badges: ['Expert'],
  },
  {
    id: '7',
    name: 'Dr. Emily Chen',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    role: 'Programming Instructor',
    rating: 4.9,
    reviewCount: 156,
    hourlyRate: 75,
    skills: ['Python', 'JavaScript', 'Code Review', 'Mentorship', 'Course Creation'],
    location: 'Chicago, IL',
    availability: 'Available',
    completedProjects: 89,
    bio: 'Former software engineer turned educator. I help beginners become confident programmers through personalized, hands-on teaching.',
    isVerified: true,
    badges: ['Top Rated', 'Expert'],
  },
  {
    id: '8',
    name: 'Marcus Thompson',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    role: 'Online Tutor',
    rating: 4.8,
    reviewCount: 203,
    hourlyRate: 55,
    skills: ['Mathematics', 'Science Tutoring', 'Test Preparation', 'Study Skills', 'One-on-One Tutoring'],
    location: 'Denver, CO',
    availability: 'Available',
    completedProjects: 145,
    bio: 'Math and science tutor with 10+ years experience. Specializing in SAT/ACT prep and helping students overcome math anxiety.',
    isVerified: true,
    badges: ['Top Rated'],
  },
  {
    id: '9',
    name: 'Sofia Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=150&h=150&fit=crop&crop=face',
    role: 'Language Teacher',
    rating: 4.9,
    reviewCount: 89,
    hourlyRate: 60,
    skills: ['ESL Teaching', 'Grammar Instruction', 'Conversational Practice', 'Language Assessment', 'Group Instruction'],
    location: 'Miami, FL',
    availability: 'Available',
    completedProjects: 67,
    bio: 'Certified ESL teacher with TEFL certification. I make language learning fun and effective through immersive conversation practice.',
    isVerified: true,
    badges: ['Rising Star'],
  },
  {
    id: '10',
    name: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Corporate Trainer',
    rating: 4.7,
    reviewCount: 42,
    hourlyRate: 120,
    skills: ['Workshop Facilitation', 'Leadership Training', 'Professional Development', 'Presentation Skills', 'Technical Training'],
    location: 'Atlanta, GA',
    availability: 'Limited',
    completedProjects: 38,
    bio: 'Executive coach and corporate trainer. I help teams and leaders develop the skills they need to excel in the modern workplace.',
    isVerified: true,
    badges: ['Expert'],
  },
  {
    id: '11',
    name: 'Lily Park',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    role: 'Music Instructor',
    rating: 5.0,
    reviewCount: 78,
    hourlyRate: 65,
    skills: ['Music Theory', 'Instrument Training', 'Voice Coaching', 'Piano', 'Guitar'],
    location: 'Los Angeles, CA',
    availability: 'Available',
    completedProjects: 56,
    bio: 'Juilliard-trained musician offering piano, guitar, and voice lessons. All ages and skill levels welcome.',
    isVerified: true,
    badges: ['Top Rated', 'Expert'],
  },
]

const categories = [
  'All Categories',
  'Design',
  'Development',
  'Mobile',
  'DevOps',
  'Data Science',
  'Teaching',
  'Marketing',
]

export default function ClientTalentPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [hourlyRateRange, setHourlyRateRange] = useState([0, 200])
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false)
  const [savedProfessionals, setSavedProfessionals] = useState<string[]>([])
  const [invitingId, setInvitingId] = useState<string | null>(null)
  const [invitedProfessionals, setInvitedProfessionals] = useState<string[]>([])

  const handleInvite = async (proId: string, proName: string) => {
    setInvitingId(proId)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setInvitedProfessionals(prev => [...prev, proId])
    setInvitingId(null)
    toast.success(`Invitation sent to ${proName}!`, {
      description: "They will receive your project invitation shortly."
    })
  }

  const handleSendMessage = (proName: string) => {
    toast.info(`Opening message to ${proName}...`)
  }

  const filteredProfessionals = mockProfessionals.filter(pro => {
    const matchesSearch = pro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pro.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pro.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesRate = pro.hourlyRate >= hourlyRateRange[0] && pro.hourlyRate <= hourlyRateRange[1]
    const matchesVerified = !showVerifiedOnly || pro.isVerified
    return matchesSearch && matchesRate && matchesVerified
  })

  const toggleSave = (id: string) => {
    setSavedProfessionals(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Find Talent" 
        subtitle="Discover verified professionals for your projects"
        userRole="client"
      />

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-4"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, role, or skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Filter Professionals</DialogTitle>
                  <DialogDescription>
                    Refine your search with additional filters
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Hourly Rate: ${hourlyRateRange[0]} - ${hourlyRateRange[1]}
                    </label>
                    <Slider
                      value={hourlyRateRange}
                      onValueChange={setHourlyRateRange}
                      min={0}
                      max={200}
                      step={10}
                      className="mt-2"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="verified"
                      checked={showVerifiedOnly}
                      onCheckedChange={(checked) => setShowVerifiedOnly(checked as boolean)}
                    />
                    <label htmlFor="verified" className="text-sm">
                      Show verified professionals only
                    </label>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProfessionals.length} professionals
            </p>
            <Select defaultValue="relevance">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="rate-low">Rate: Low to High</SelectItem>
                <SelectItem value="rate-high">Rate: High to Low</SelectItem>
                <SelectItem value="projects">Most Projects</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Professional Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfessionals.map((pro, index) => (
              <motion.div
                key={pro.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="glass-card hover:shadow-lg hover:shadow-primary/5 transition-all h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={pro.avatar} />
                            <AvatarFallback>{pro.name[0]}</AvatarFallback>
                          </Avatar>
                          {pro.isVerified && (
                            <CheckCircle className="absolute -bottom-1 -right-1 h-5 w-5 text-primary fill-background" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold">{pro.name}</h3>
                          <p className="text-sm text-muted-foreground">{pro.role}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => toggleSave(pro.id)}
                      >
                        <Heart className={savedProfessionals.includes(pro.id) ? 'h-4 w-4 fill-destructive text-destructive' : 'h-4 w-4'} />
                      </Button>
                    </div>

                    <div className="flex items-center gap-3 mb-3 text-sm">
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        {pro.rating} ({pro.reviewCount})
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {pro.location}
                      </span>
                    </div>

                    {pro.badges.length > 0 && (
                      <div className="flex gap-1.5 mb-3">
                        {pro.badges.map((badge) => (
                          <Badge key={badge} variant="secondary" className="text-xs gap-1">
                            <Award className="h-3 w-3" />
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    )}

                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {pro.bio}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {pro.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {pro.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{pro.skills.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t">
                      <div>
                        <p className="text-lg font-bold">${pro.hourlyRate}/hr</p>
                        <p className="text-xs text-muted-foreground">
                          {pro.completedProjects} projects completed
                        </p>
                      </div>
                      <Badge variant={pro.availability === 'Available' ? 'default' : 'secondary'}>
                        {pro.availability}
                      </Badge>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="flex-1">
                            View Profile
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <div className="flex items-center gap-4">
                              <Avatar className="h-16 w-16">
                                <AvatarImage src={pro.avatar} />
                                <AvatarFallback>{pro.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <DialogTitle className="flex items-center gap-2">
                                  {pro.name}
                                  {pro.isVerified && (
                                    <CheckCircle className="h-5 w-5 text-primary" />
                                  )}
                                </DialogTitle>
                                <DialogDescription>{pro.role}</DialogDescription>
                              </div>
                            </div>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="flex items-center gap-6 text-sm">
                              <span className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-warning text-warning" />
                                {pro.rating} ({pro.reviewCount} reviews)
                              </span>
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                {pro.location}
                              </span>
                              <span className="flex items-center gap-1 text-muted-foreground">
                                <Briefcase className="h-4 w-4" />
                                {pro.completedProjects} projects
                              </span>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">About</h4>
                              <p className="text-sm text-muted-foreground">{pro.bio}</p>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Skills</h4>
                              <div className="flex flex-wrap gap-2">
                                {pro.skills.map((skill) => (
                                  <Badge key={skill} variant="secondary">{skill}</Badge>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                              <div>
                                <p className="text-2xl font-bold">${pro.hourlyRate}/hr</p>
                                <p className="text-sm text-muted-foreground">Hourly Rate</p>
                              </div>
                              <Badge variant={pro.availability === 'Available' ? 'default' : 'secondary'} className="text-sm">
                                {pro.availability}
                              </Badge>
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => handleSendMessage(pro.name)}>
                              <MessageSquare className="mr-2 h-4 w-4" />
                              Send Message
                            </Button>
                            <Button 
                              onClick={() => handleInvite(pro.id, pro.name)}
                              disabled={invitingId === pro.id || invitedProfessionals.includes(pro.id)}
                            >
                              {invitingId === pro.id ? (
                                <>
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                  Inviting...
                                </>
                              ) : invitedProfessionals.includes(pro.id) ? (
                                <>
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Invited
                                </>
                              ) : (
                                <>
                                  <Send className="mr-2 h-4 w-4" />
                                  Invite to Project
                                </>
                              )}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleInvite(pro.id, pro.name)}
                        disabled={invitingId === pro.id || invitedProfessionals.includes(pro.id)}
                      >
                        {invitingId === pro.id ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                            Inviting...
                          </>
                        ) : invitedProfessionals.includes(pro.id) ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Invited
                          </>
                        ) : (
                          "Invite"
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
