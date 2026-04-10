// User types
export type UserRole = 'client' | 'professional'

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: UserRole
  isVerified: boolean
  createdAt: Date
}

export interface ClientProfile extends User {
  role: 'client'
  companyName?: string
  industry?: string
  projectsPosted: number
  totalSpent: number
}

export interface ProfessionalProfile extends User {
  role: 'professional'
  headline: string
  bio: string
  skills: string[]
  roles: ProfessionalRole[]
  hourlyRate: number
  availability: AvailabilityStatus
  rating: number
  reviewCount: number
  completedProjects: number
  totalEarned: number
  badges: Badge[]
  portfolio: PortfolioItem[]
}

// Professional role management
export interface ProfessionalRole {
  id: string
  title: string
  description: string
  skills: string[]
  yearsExperience: number
  hourlyRate: number
  isActive: boolean
}

export type AvailabilityStatus = 'available' | 'limited' | 'unavailable'

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  earnedAt: Date
}

export interface PortfolioItem {
  id: string
  title: string
  description: string
  images: string[]
  skills: string[]
  link?: string
}

// Project types
export type ProjectStatus = 'draft' | 'open' | 'in_progress' | 'completed' | 'cancelled'
export type MilestoneStatus = 'pending' | 'in_progress' | 'review' | 'completed' | 'paid'

export interface Project {
  id: string
  title: string
  description: string
  clientId: string
  client: ClientProfile
  professionalId?: string
  professional?: ProfessionalProfile
  status: ProjectStatus
  budget: Budget
  milestones: Milestone[]
  skills: string[]
  deadline?: Date
  createdAt: Date
  updatedAt: Date
  applicants: Application[]
}

export interface Budget {
  type: 'fixed' | 'hourly'
  amount: number
  currency: string
}

export interface Milestone {
  id: string
  title: string
  description: string
  amount: number
  status: MilestoneStatus
  dueDate?: Date
  deliverables: string[]
  order: number
}

export interface Application {
  id: string
  projectId: string
  professionalId: string
  professional: ProfessionalProfile
  coverLetter: string
  proposedRate: number
  estimatedDuration: string
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: Date
}

// Opportunity feed
export interface Opportunity {
  id: string
  title: string
  description: string
  client: {
    name: string
    avatar?: string
    isVerified: boolean
  }
  budget: Budget
  skills: string[]
  deadline?: Date
  postedAt: Date
  applicantCount: number
  matchScore?: number
}

// Chat/Messages
export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  createdAt: Date
  isRead: boolean
}

export interface Conversation {
  id: string
  participants: User[]
  lastMessage?: Message
  unreadCount: number
  projectId?: string
}

// Payment types
export type PaymentStatus = 'pending' | 'in_escrow' | 'released' | 'refunded' | 'disputed'

export interface Payment {
  id: string
  projectId: string
  milestoneId?: string
  amount: number
  currency: string
  status: PaymentStatus
  createdAt: Date
  releasedAt?: Date
}

export interface EscrowAccount {
  projectId: string
  totalFunded: number
  availableBalance: number
  pendingRelease: number
  currency: string
}

// Notifications
export type NotificationType = 
  | 'application_received'
  | 'application_accepted'
  | 'milestone_completed'
  | 'payment_received'
  | 'message_received'
  | 'project_update'

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  link?: string
  isRead: boolean
  createdAt: Date
}

// AI Role Detection
export interface RoleSuggestion {
  title: string
  confidence: number
  skills: string[]
  rationale: string
}

export interface AIRoleDetectionResult {
  suggestions: RoleSuggestion[]
  clarifyingQuestions?: string[]
}

// Stats
export interface DashboardStats {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalSpent?: number
  totalEarned?: number
  pendingPayments: number
  unreadMessages: number
}
