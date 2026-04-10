"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Wallet, 
  Building, 
  Shield, 
  CheckCircle2,
  Clock,
  ArrowDownRight,
  DollarSign,
  FileText,
  Download,
  Eye,
  TrendingUp,
  Calendar,
  AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"

const earnings = [
  { id: "1", project: "E-Commerce Platform", client: "TechStart Inc", amount: 3500, date: "Mar 28, 2026", status: "completed" },
  { id: "2", project: "Mobile App UI", client: "FoodieApp", amount: 2200, date: "Mar 25, 2026", status: "completed" },
  { id: "3", project: "Brand Identity", client: "GreenLeaf Co", amount: 1800, date: "Mar 20, 2026", status: "completed" },
  { id: "4", project: "Dashboard Redesign", client: "DataFlow", amount: 4500, date: "Pending", status: "in_escrow" },
  { id: "5", project: "API Integration", client: "CloudSync", amount: 2800, date: "Pending", status: "in_escrow" },
]

const withdrawalMethods = [
  { id: "1", type: "bank", name: "Bank Account", details: "Chase ***1234", isDefault: true },
  { id: "2", type: "wallet", name: "Digital Wallet", details: "PayPal - john@email.com", isDefault: false },
]

export default function ProfessionalPaymentsPage() {
  const [isWithdrawing, setIsWithdrawing] = useState(false)

  const availableBalance = 7500
  const pendingBalance = earnings.filter(e => e.status === "in_escrow").reduce((sum, e) => sum + e.amount, 0)
  const totalEarned = earnings.filter(e => e.status === "completed").reduce((sum, e) => sum + e.amount, 0)
  const thisMonthEarnings = 5700

  const handleWithdraw = async () => {
    setIsWithdrawing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsWithdrawing(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Earnings</h1>
        <p className="text-muted-foreground">
          Track your earnings and manage withdrawals
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Available</p>
                  <p className="text-2xl font-bold text-success">${availableBalance.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Ready to withdraw</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                  <Wallet className="h-6 w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Escrow</p>
                  <p className="text-2xl font-bold text-foreground">${pendingBalance.toLocaleString()}</p>
                  <p className="text-xs text-info mt-1">Awaiting release</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-info/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-foreground">${thisMonthEarnings.toLocaleString()}</p>
                  <p className="text-xs text-success mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    +23% vs last month
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Earned</p>
                  <p className="text-2xl font-bold text-foreground">${totalEarned.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">All time</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Withdraw CTA */}
      <Card className="glass-card border-success/20 gradient-brand-subtle">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Ready to Withdraw</h3>
              <p className="text-muted-foreground">
                You have <span className="text-success font-semibold">${availableBalance.toLocaleString()}</span> available for withdrawal
              </p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2">
                  <Wallet className="h-4 w-4" />
                  Withdraw Funds
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Funds</DialogTitle>
                  <DialogDescription>
                    Transfer your available balance to your bank account or wallet
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="text-center p-4 rounded-lg glass-subtle">
                    <p className="text-sm text-muted-foreground">Available Balance</p>
                    <p className="text-3xl font-bold text-success">${availableBalance.toLocaleString()}</p>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-medium">Withdraw to</label>
                    {withdrawalMethods.map(method => (
                      <div 
                        key={method.id}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          method.isDefault 
                            ? "glass-subtle border-2 border-primary/20" 
                            : "glass-subtle hover:bg-accent/5"
                        }`}
                      >
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          {method.type === "bank" ? (
                            <Building className="h-5 w-5 text-primary" />
                          ) : (
                            <Wallet className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{method.name}</p>
                          <p className="text-sm text-muted-foreground">{method.details}</p>
                        </div>
                        {method.isDefault && <Badge variant="secondary">Default</Badge>}
                      </div>
                    ))}
                  </div>

                  <div className="glass-subtle rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-info mt-0.5" />
                      <p className="text-xs text-muted-foreground">
                        Withdrawals are typically processed within 1-3 business days. A 2.5% processing fee applies.
                      </p>
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={handleWithdraw}
                    disabled={isWithdrawing}
                  >
                    {isWithdrawing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="mr-2"
                        >
                          <Clock className="h-4 w-4" />
                        </motion.div>
                        Processing...
                      </>
                    ) : (
                      <>
                        Withdraw ${availableBalance.toLocaleString()}
                      </>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="earnings" className="space-y-6">
        <TabsList className="glass">
          <TabsTrigger value="earnings">Earnings History</TabsTrigger>
          <TabsTrigger value="pending">Pending Releases</TabsTrigger>
          <TabsTrigger value="withdrawals">Withdrawal Methods</TabsTrigger>
        </TabsList>

        <TabsContent value="earnings" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Earnings History</CardTitle>
              <CardDescription>All your completed project payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {earnings.filter(e => e.status === "completed").map((earning, index) => (
                  <motion.div
                    key={earning.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-lg glass-subtle"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center">
                        <ArrowDownRight className="h-5 w-5 text-success" />
                      </div>
                      <div>
                        <p className="font-medium">{earning.project}</p>
                        <p className="text-sm text-muted-foreground">{earning.client}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-success">+${earning.amount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{earning.date}</p>
                      </div>
                      <Badge variant="default">Completed</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Pending Releases</CardTitle>
              <CardDescription>Funds awaiting client approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {earnings.filter(e => e.status === "in_escrow").map((earning, index) => (
                  <motion.div
                    key={earning.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-lg glass-subtle"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-info/10 flex items-center justify-center">
                        <Shield className="h-5 w-5 text-info" />
                      </div>
                      <div>
                        <p className="font-medium">{earning.project}</p>
                        <p className="text-sm text-muted-foreground">{earning.client}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold">${earning.amount.toLocaleString()}</p>
                        <p className="text-xs text-info">In Escrow</p>
                      </div>
                      <Badge variant="secondary">Pending</Badge>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg glass-subtle">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-info mt-0.5" />
                  <div>
                    <p className="font-medium">Escrow Protection</p>
                    <p className="text-sm text-muted-foreground">
                      Funds will be automatically released once the client approves your completed work.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdrawals" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Withdrawal Methods</CardTitle>
              <CardDescription>Manage where you receive your earnings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {withdrawalMethods.map(method => (
                <div 
                  key={method.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    method.isDefault 
                      ? "glass-subtle border-2 border-primary/20" 
                      : "glass-subtle"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      {method.type === "bank" ? (
                        <Building className="h-5 w-5 text-primary" />
                      ) : (
                        <Wallet className="h-5 w-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{method.name}</p>
                      <p className="text-sm text-muted-foreground">{method.details}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {method.isDefault ? (
                      <Badge>Default</Badge>
                    ) : (
                      <Button variant="outline" size="sm">Set Default</Button>
                    )}
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full">
                <Building className="h-4 w-4 mr-2" />
                Add Withdrawal Method
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
