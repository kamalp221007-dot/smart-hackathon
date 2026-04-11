'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Briefcase, Users, ArrowRight, CheckCircle2, Shield, Wallet, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/brand/logo'
import type { UserRole } from '@/lib/types'

interface RoleCardProps {
  role: UserRole
  title: string
  subtitle: string
  description: string
  features: string[]
  icon: React.ReactNode
  isSelected: boolean
  onSelect: () => void
  image: string
  accentColor: string
  priority?: boolean
}

function RoleCard({
  role,
  title,
  subtitle,
  description,
  features,
  icon,
  isSelected,
  onSelect,
  image,
  accentColor,
  priority = false,
}: RoleCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      whileHover={{ scale: 1.015, y: -4 }}
      whileTap={{ scale: 0.995 }}
      className={`group relative w-full text-left overflow-hidden rounded-2xl border transition-all duration-500 ${
        isSelected
          ? 'border-primary shadow-2xl shadow-primary/20 bg-card'
          : 'border-border bg-card/50 hover:border-primary/40 hover:shadow-xl hover:bg-card'
      }`}
    >
      {/* Image header */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className={`object-cover transition-transform duration-700 ${isSelected ? 'scale-105' : 'group-hover:scale-105'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
        
        {/* Escrow badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md"
          style={{
            background: 'linear-gradient(135deg, oklch(0.62 0.15 155 / 0.9), oklch(0.55 0.16 175 / 0.9))',
            color: 'white'
          }}
        >
          <Shield className="w-3.5 h-3.5" />
          Escrow Protected
        </motion.div>
        
        {/* Selection indicator */}
        {isSelected && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute top-4 right-4 p-2 rounded-full shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
              color: 'white'
            }}
          >
            <CheckCircle2 className="w-5 h-5" />
          </motion.div>
        )}
      </div>

      <div className="p-6">
        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 3 }}
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg text-white"
          style={{
            background: `linear-gradient(135deg, ${accentColor})`
          }}
        >
          {icon}
        </motion.div>

        {/* Content */}
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>

          {/* Features */}
          <ul className="space-y-2.5 pt-3">
            {features.map((feature, index) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2.5 text-sm"
              >
                <div className="p-1 rounded-full" style={{ background: 'oklch(0.62 0.15 155 / 0.15)' }}>
                  <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'oklch(0.65 0.17 155)' }} />
                </div>
                <span className="text-foreground">{feature}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.button>
  )
}

export function RoleSelection() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div 
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, oklch(0.72 0.17 195 / 0.4), transparent 70%)'
          }}
        />
        <div 
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-25"
          style={{
            background: 'radial-gradient(circle, oklch(0.58 0.2 255 / 0.4), transparent 70%)'
          }}
        />
        {/* Subtle grid */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(oklch(0.72 0.17 195 / 0.5) 1px, transparent 1px),
                              linear-gradient(90deg, oklch(0.72 0.17 195 / 0.5) 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}
        />
      </div>

      {/* Header */}
      <header className="p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Logo size="md" />
        </motion.div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-6 md:p-8">
        <div className="w-full max-w-4xl">
          {/* Title section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-10"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
              How would you like to use{' '}
              <span className="text-gradient-vibrant">Freeklix</span>?
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
              Choose your primary role. You can always switch or add additional capabilities later.
            </p>
          </motion.div>

          {/* Role cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6 mb-10"
          >
            <RoleCard
              role="client"
              title="I&apos;m a Client"
              subtitle="Looking to hire talent"
              description="Post projects, find verified professionals, and manage your work with structured milestones and secure escrow payments."
              features={[
                'AI-powered talent matching',
                'Verified professional network',
                'Milestone-based tracking',
                'Secure escrow payments',
              ]}
              icon={<Briefcase className="w-6 h-6" />}
              isSelected={selectedRole === 'client'}
              onSelect={() => setSelectedRole('client')}
              image="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=300&fit=crop"
              accentColor="#22d3ee, #06b6d4"
              priority
            />

            <RoleCard
              role="professional"
              title="I&apos;m a Professional"
              subtitle="Looking for opportunities"
              description="Showcase your skills, find quality projects, manage multiple roles, and get paid securely through our escrow system."
              features={[
                'Multi-role management',
                'Smart opportunity matching',
                'Escrow-protected payments',
                'Achievement badges',
              ]}
              icon={<Users className="w-6 h-6" />}
              isSelected={selectedRole === 'professional'}
              onSelect={() => setSelectedRole('professional')}
              image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=300&fit=crop"
              accentColor="#3b82f6, #6366f1"
            />
          </motion.div>

          {/* Continue button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              {selectedRole ? (
                <Button
                  size="lg"
                  asChild
                  className="h-14 px-10 text-base gap-2 shadow-xl"
                  style={{
                    background: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
                    boxShadow: '0 20px 40px -10px oklch(0.72 0.17 195 / 0.4)'
                  }}
                >
                  <Link href={`/auth/signup?role=${selectedRole}`} prefetch={false}>
                    Sign Up
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              ) : (
                <Button
                  size="lg"
                  disabled
                  className="h-14 px-10 text-base gap-2 shadow-xl disabled:opacity-50 disabled:shadow-none"
                  style={{
                    background: 'linear-gradient(135deg, #22d3ee, #3b82f6)'
                  }}
                >
                  Sign Up
                  <ArrowRight className="w-5 h-5" />
                </Button>
              )}
            </motion.div>
          </motion.div>

          {/* Sign in link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center mt-4"
          >
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link href="/auth/signin" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </motion.div>
        </div>
      </main>

      {/* Footer features */}
      <footer className="p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            <span>AI-Powered Matching</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            <span>Verified Profiles</span>
          </div>
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            <span>Secure Escrow</span>
          </div>
        </motion.div>
      </footer>
    </div>
  )
}
