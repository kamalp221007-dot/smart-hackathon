"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  CreditCard, 
  Wallet, 
  Building, 
  Shield, 
  Lock,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  FileText,
  Sparkles,
  Loader2,
  Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { toast } from "sonner"
import { mockPayments, mockReceipts } from "@/lib/mock-data"

export default function ClientPaymentsPage() {
  const [selectedPayment, setSelectedPayment] = useState<typeof mockPayments[0] | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [payments, setPayments] = useState(mockPayments)
  const [releasingId, setReleasingId] = useState<string | null>(null)

  const escrowBalance = payments
    .filter(p => p.status === "in_escrow")
    .reduce((sum, p) => sum + p.amount, 0)

  const totalPaid = payments
    .filter(p => p.status === "completed")
    .reduce((sum, p) => sum + p.amount, 0)

  const pendingPayments = payments.filter(p => p.status === "pending")

  const handleFundEscrow = async () => {
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setSelectedPayment(null)
    toast.success("Escrow funded successfully!")
  }

  const handleReleasePayment = async (paymentId: string) => {
    setReleasingId(paymentId)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setPayments(prev => prev.map(p => 
      p.id === paymentId ? { ...p, status: "completed" as const, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) } : p
    ))
    setReleasingId(null)
    toast.success("Payment released successfully!", {
      description: "The professional has been paid."
    })
  }

  const handleDownloadReceipt = (receipt: typeof mockReceipts[0]) => {
    toast.success("Downloading receipt...", {
      description: `Receipt for ${receipt.projectName}`
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      <DashboardHeader 
        title="Payments"
        subtitle="Manage escrow payments and view transaction history"
      />
      <main className="flex-1 p-6 space-y-6">

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Escrow Balance</p>
                  <p className="text-2xl font-bold text-foreground">${escrowBalance.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Securely held</p>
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
          transition={{ delay: 0.1 }}
        >
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Paid</p>
                  <p className="text-2xl font-bold text-foreground">${totalPaid.toLocaleString()}</p>
                  <p className="text-xs text-success mt-1">All time</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-success" />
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
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-foreground">{pendingPayments.length}</p>
                  <p className="text-xs text-warning mt-1">Awaiting action</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-warning/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="transactions" className="space-y-6">
        <TabsList className="glass">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="escrow">Escrow</TabsTrigger>
          <TabsTrigger value="receipts">Receipts</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>All your payment transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {payments.map((payment, index) => (
                  <motion.div
                    key={payment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-lg glass-subtle hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        payment.type === "outgoing" 
                          ? "bg-destructive/10" 
                          : "bg-success/10"
                      }`}>
                        {payment.type === "outgoing" ? (
                          <ArrowUpRight className="h-5 w-5 text-destructive" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5 text-success" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{payment.description}</p>
                        <p className="text-sm text-muted-foreground">{payment.recipient}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className={`font-semibold ${
                          payment.type === "outgoing" ? "text-destructive" : "text-success"
                        }`}>
                          {payment.type === "outgoing" ? "-" : "+"}${payment.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">{payment.date}</p>
                      </div>
                      <Badge variant={
                        payment.status === "completed" ? "default" :
                        payment.status === "in_escrow" ? "secondary" :
                        payment.status === "pending" ? "outline" : "destructive"
                      }>
                        {payment.status === "in_escrow" ? "In Escrow" : 
                         payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="escrow" className="space-y-4">
          <Card className="glass-card border-info/20">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-info" />
                <CardTitle>Escrow Protection</CardTitle>
              </div>
              <CardDescription>
                Funds are securely held until project milestones are completed and approved
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* How it works */}
              <div className="grid gap-4 md:grid-cols-4">
                {[
                  { icon: DollarSign, title: "Deposit", desc: "Fund escrow" },
                  { icon: Lock, title: "Secure", desc: "Funds held safely" },
                  { icon: CheckCircle2, title: "Approve", desc: "Review work" },
                  { icon: Wallet, title: "Release", desc: "Pay professional" }
                ].map((step, i) => (
                  <div key={i} className="text-center p-4 rounded-lg glass-subtle">
                    <div className="h-10 w-10 rounded-full bg-info/10 flex items-center justify-center mx-auto mb-2">
                      <step.icon className="h-5 w-5 text-info" />
                    </div>
                    <p className="font-medium text-sm">{step.title}</p>
                    <p className="text-xs text-muted-foreground">{step.desc}</p>
                  </div>
                ))}
              </div>

              {/* Active Escrows */}
              <div>
                <h4 className="font-medium mb-3">Active Escrows</h4>
                <div className="space-y-3">
                  {payments.filter(p => p.status === "in_escrow").map(payment => (
                    <div 
                      key={payment.id}
                      className="flex items-center justify-between p-4 rounded-lg glass-subtle"
                    >
                      <div>
                        <p className="font-medium">{payment.description}</p>
                        <p className="text-sm text-muted-foreground">
                          Professional: {payment.recipient}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="font-semibold">${payment.amount.toLocaleString()}</p>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleReleasePayment(payment.id)}
                          disabled={releasingId === payment.id}
                        >
                          {releasingId === payment.id ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                              Releasing...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-1" />
                              Release
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="receipts" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Receipts & Invoices</CardTitle>
              <CardDescription>Download receipts for completed transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockReceipts.map((receipt, index) => (
                  <motion.div
                    key={receipt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-lg glass-subtle"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{receipt.projectName}</p>
                        <p className="text-sm text-muted-foreground">
                          {receipt.date} | ID: {receipt.transactionId}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-semibold">${receipt.amount.toLocaleString()}</p>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Receipt</DialogTitle>
                            <DialogDescription>Transaction details</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="text-center pb-4 border-b">
                              <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
                                <CheckCircle2 className="h-6 w-6 text-success" />
                              </div>
                              <p className="font-semibold text-lg">Payment Successful</p>
                            </div>
                            <div className="space-y-3">
                              {[
                                { label: "Project", value: receipt.projectName },
                                { label: "Professional", value: receipt.professional },
                                { label: "Amount", value: `$${receipt.amount.toLocaleString()}` },
                                { label: "Transaction ID", value: receipt.transactionId },
                                { label: "Payment Method", value: receipt.paymentMethod },
                                { label: "Date", value: receipt.date },
                              ].map(item => (
                                <div key={item.label} className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">{item.label}</span>
                                  <span className="font-medium">{item.value}</span>
                                </div>
                              ))}
                            </div>
                            <Button className="w-full" variant="outline" onClick={() => handleDownloadReceipt(receipt)}>
                              <Download className="h-4 w-4 mr-2" />
                              Download PDF
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" variant="ghost" onClick={() => handleDownloadReceipt(receipt)}>
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methods" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Manage your payment methods for escrow funding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Existing Methods */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-lg glass-subtle border-2 border-primary/20">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Visa ending in 4242</p>
                      <p className="text-sm text-muted-foreground">Expires 12/2027</p>
                    </div>
                  </div>
                  <Badge>Default</Badge>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg glass-subtle">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Wallet className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">Digital Wallet</p>
                      <p className="text-sm text-muted-foreground">Apple Pay connected</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.success("Apple Pay set as default")}>Set Default</Button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg glass-subtle">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <Building className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">Bank Account</p>
                      <p className="text-sm text-muted-foreground">Chase ***1234</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.success("Bank account set as default")}>Set Default</Button>
                </div>
              </div>

              <Button variant="outline" className="w-full" onClick={() => toast.info("Add payment method feature coming soon")}>
                <CreditCard className="h-4 w-4 mr-2" />
                Add Payment Method
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </main>
    </div>
  )
}
