"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  MessageCircle,
  FileText,
  HelpCircle,
  Mail,
  ExternalLink,
  Search,
  ChevronRight,
  Shield,
  DollarSign,
  Users,
  Briefcase
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const helpCategories = [
  {
    title: "Getting Started",
    icon: HelpCircle,
    description: "Learn the basics of Freeklix",
    articles: ["Creating your profile", "Finding projects", "Submitting proposals"]
  },
  {
    title: "Payments & Escrow",
    icon: DollarSign,
    description: "Understand how payments work",
    articles: ["How escrow works", "Releasing funds", "Payment methods"]
  },
  {
    title: "Projects",
    icon: Briefcase,
    description: "Managing your projects",
    articles: ["Creating milestones", "Delivering work", "Project completion"]
  },
  {
    title: "Account & Security",
    icon: Shield,
    description: "Keep your account safe",
    articles: ["Account settings", "Two-factor authentication", "Privacy controls"]
  },
]

const faqs = [
  {
    question: "How does the escrow system work?",
    answer: "When a client funds a milestone, the money is held securely in escrow. Once you complete and submit the work, the client reviews it. Upon approval, the funds are released to your account. This protects both parties in the transaction."
  },
  {
    question: "How long does it take to receive payment?",
    answer: "Once a client approves your milestone and releases the funds, the payment typically appears in your account within 1-3 business days, depending on your withdrawal method."
  },
  {
    question: "Can I work on multiple projects at once?",
    answer: "Yes! You can manage multiple active projects simultaneously. We recommend setting your availability status appropriately so clients know your current capacity."
  },
  {
    question: "What if there's a dispute with a client?",
    answer: "If you encounter any issues with a project or client, our support team is here to help mediate. You can open a dispute through the project page, and our team will review the situation and work towards a fair resolution."
  },
  {
    question: "How do I improve my visibility to clients?",
    answer: "Complete your profile with a professional photo, detailed bio, and showcase your best work in your portfolio. Maintaining high ratings and quick response times also helps you appear higher in search results."
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
              <span className="text-xs font-bold text-white">F</span>
            </div>
            <span className="text-lg font-semibold text-gradient">Freeklix</span>
          </Link>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Link>
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Search our help center or browse categories below
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for help..."
              className="h-14 pl-12 text-lg"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-12"
        >
          {helpCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card className="h-full hover:shadow-lg hover:shadow-primary/5 transition-all cursor-pointer group">
                <CardHeader>
                  <div className="p-3 rounded-xl bg-primary/10 w-fit mb-2 group-hover:bg-primary/20 transition-colors">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-base">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.articles.map((article) => (
                      <li key={article} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                        <ChevronRight className="h-3 w-3" />
                        {article}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
          <Card>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-primary/10 via-violet-500/5 to-background">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="text-xl font-bold mb-2">Still need help?</h2>
                  <p className="text-muted-foreground">
                    Our support team is available 24/7 to assist you
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="gap-2">
                    <Mail className="h-4 w-4" />
                    Email Support
                  </Button>
                  <Button className="gap-2 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700">
                    <MessageCircle className="h-4 w-4" />
                    Live Chat
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
