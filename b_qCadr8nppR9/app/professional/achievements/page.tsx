"use client"

import { motion } from "framer-motion"
import { 
  Trophy, 
  Star, 
  Zap, 
  Target, 
  Clock,
  Award,
  TrendingUp,
  CheckCircle2,
  Medal,
  Crown,
  Flame,
  Shield
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const achievements = [
  {
    id: "1",
    name: "Rising Star",
    description: "Complete your first 5 projects",
    icon: Star,
    progress: 100,
    earned: true,
    earnedDate: "Jan 15, 2026",
    color: "text-warning"
  },
  {
    id: "2",
    name: "Reliable Worker",
    description: "Maintain 100% delivery rate for 10 projects",
    icon: Shield,
    progress: 100,
    earned: true,
    earnedDate: "Feb 20, 2026",
    color: "text-info"
  },
  {
    id: "3",
    name: "Top Rated",
    description: "Achieve 4.8+ average rating",
    icon: Crown,
    progress: 100,
    earned: true,
    earnedDate: "Mar 10, 2026",
    color: "text-primary"
  },
  {
    id: "4",
    name: "Fast Deliverer",
    description: "Complete 5 projects before deadline",
    icon: Zap,
    progress: 80,
    earned: false,
    current: 4,
    target: 5,
    color: "text-success"
  },
  {
    id: "5",
    name: "Streak Master",
    description: "Maintain a 30-day active streak",
    icon: Flame,
    progress: 70,
    earned: false,
    current: 21,
    target: 30,
    color: "text-destructive"
  },
  {
    id: "6",
    name: "Elite Professional",
    description: "Earn $10,000+ on the platform",
    icon: Trophy,
    progress: 75,
    earned: false,
    current: 7500,
    target: 10000,
    color: "text-accent"
  }
]

const stats = {
  projectsCompleted: 23,
  averageRating: 4.9,
  onTimeDelivery: 100,
  currentStreak: 21,
  totalEarnings: 7500,
  repeatClients: 8
}

export default function AchievementsPage() {
  const earnedCount = achievements.filter(a => a.earned).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Achievements</h1>
          <p className="text-muted-foreground">
            Track your progress and unlock badges
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 glass-subtle rounded-lg px-4 py-2">
            <Trophy className="h-5 w-5 text-warning" />
            <span className="font-semibold">{earnedCount}/{achievements.length}</span>
            <span className="text-sm text-muted-foreground">Earned</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {[
          { label: "Projects", value: stats.projectsCompleted, icon: CheckCircle2 },
          { label: "Rating", value: stats.averageRating, icon: Star },
          { label: "On-Time", value: `${stats.onTimeDelivery}%`, icon: Clock },
          { label: "Streak", value: `${stats.currentStreak}d`, icon: Flame },
          { label: "Earned", value: `$${(stats.totalEarnings/1000).toFixed(1)}k`, icon: TrendingUp },
          { label: "Repeat", value: stats.repeatClients, icon: Target }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <stat.icon className="h-5 w-5 mx-auto mb-2 text-primary" />
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className={`glass-card h-full transition-all ${
              achievement.earned 
                ? "border-primary/20 gradient-brand-subtle" 
                : "opacity-90"
            }`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${
                    achievement.earned 
                      ? "bg-primary/20" 
                      : "bg-muted"
                  }`}>
                    <achievement.icon className={`h-7 w-7 ${
                      achievement.earned 
                        ? achievement.color 
                        : "text-muted-foreground"
                    }`} />
                  </div>
                  {achievement.earned ? (
                    <Badge className="bg-success/10 text-success border-success/20">
                      Earned
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      {achievement.progress}%
                    </Badge>
                  )}
                </div>

                <h3 className="font-semibold mb-1">{achievement.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {achievement.description}
                </p>

                {achievement.earned ? (
                  <p className="text-xs text-muted-foreground">
                    Earned on {achievement.earnedDate}
                  </p>
                ) : (
                  <div className="space-y-2">
                    <Progress value={achievement.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      {achievement.current?.toLocaleString()} / {achievement.target?.toLocaleString()}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Leaderboard Teaser */}
      <Card className="glass-card">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Medal className="h-5 w-5 text-warning" />
            <CardTitle>Your Ranking</CardTitle>
          </div>
          <CardDescription>
            How you compare to other professionals in your category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-warning to-warning/50 flex items-center justify-center">
                <span className="text-2xl font-bold text-warning-foreground">#12</span>
              </div>
              <div>
                <p className="font-semibold">Top 5%</p>
                <p className="text-sm text-muted-foreground">in Web Development</p>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-lg glass-subtle">
                <p className="text-lg font-bold text-warning">4.9</p>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
              <div className="text-center p-3 rounded-lg glass-subtle">
                <p className="text-lg font-bold text-success">100%</p>
                <p className="text-xs text-muted-foreground">Completion</p>
              </div>
              <div className="text-center p-3 rounded-lg glass-subtle">
                <p className="text-lg font-bold text-info">23</p>
                <p className="text-xs text-muted-foreground">Projects</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
