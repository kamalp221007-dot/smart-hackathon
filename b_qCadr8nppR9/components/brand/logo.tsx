"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  showText?: boolean
  className?: string
  animated?: boolean
}

const sizes = {
  sm: { icon: 24, text: "text-lg" },
  md: { icon: 32, text: "text-xl" },
  lg: { icon: 40, text: "text-2xl" },
  xl: { icon: 56, text: "text-4xl" },
}

export function Logo({ 
  size = "md", 
  showText = true, 
  className,
  animated = true 
}: LogoProps) {
  const { icon, text } = sizes[size]
  
  const IconWrapper = animated ? motion.div : "div"
  const iconProps = animated ? {
    whileHover: { scale: 1.05 },
    transition: { type: "spring", stiffness: 400, damping: 10 }
  } : {}

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <IconWrapper 
        className="relative"
        {...iconProps}
      >
        {/* Logo Mark - Abstract N with neural network nodes */}
        <svg 
          width={icon} 
          height={icon} 
          viewBox="0 0 48 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Gradient definitions */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.78 0.17 195)" />
              <stop offset="50%" stopColor="oklch(0.68 0.18 220)" />
              <stop offset="100%" stopColor="oklch(0.62 0.2 255)" />
            </linearGradient>
            <linearGradient id="logoGradientDark" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.72 0.17 195)" />
              <stop offset="100%" stopColor="oklch(0.58 0.2 255)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Background circle with subtle gradient */}
          <circle 
            cx="24" 
            cy="24" 
            r="22" 
            fill="url(#logoGradient)" 
            opacity="0.1"
          />
          
          {/* Main hexagonal shape */}
          <path 
            d="M24 4L42 14V34L24 44L6 34V14L24 4Z" 
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          
          {/* Inner N shape - stylized */}
          <path 
            d="M16 32V16L24 28L32 16V32" 
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
          />
          
          {/* Neural network nodes */}
          <circle cx="16" cy="16" r="3" fill="url(#logoGradient)" />
          <circle cx="32" cy="16" r="3" fill="url(#logoGradient)" />
          <circle cx="24" cy="28" r="3" fill="url(#logoGradient)" />
          <circle cx="16" cy="32" r="2.5" fill="url(#logoGradient)" />
          <circle cx="32" cy="32" r="2.5" fill="url(#logoGradient)" />
          
          {/* Connection lines between nodes */}
          <line x1="16" y1="16" x2="32" y2="16" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.4" />
          <line x1="16" y1="32" x2="32" y2="32" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.4" />
        </svg>
        
        {/* Subtle glow effect */}
        {animated && (
          <motion.div 
            className="absolute inset-0 rounded-full blur-xl opacity-40"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.17 195 / 0.5), oklch(0.58 0.2 255 / 0.3))"
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        )}
      </IconWrapper>
      
      {showText && (
        <div className="flex flex-col">
          <span className={cn(
            "font-bold tracking-tight leading-none",
            text
          )}>
            <span className="text-gradient-vibrant">Nexus</span>
            <span className="text-foreground">AI</span>
          </span>
          {size === "xl" && (
            <span className="text-xs text-muted-foreground tracking-widest uppercase mt-0.5">
              Professional Marketplace
            </span>
          )}
        </div>
      )}
    </div>
  )
}

// Minimal logo for favicons and compact spaces
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 48 48" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="markGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#markGradient)" opacity="0.15" />
      <path 
        d="M24 4L42 14V34L24 44L6 34V14L24 4Z" 
        fill="none"
        stroke="url(#markGradient)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path 
        d="M16 32V16L24 28L32 16V32" 
        fill="none"
        stroke="url(#markGradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="3" fill="url(#markGradient)" />
      <circle cx="32" cy="16" r="3" fill="url(#markGradient)" />
      <circle cx="24" cy="28" r="3" fill="url(#markGradient)" />
    </svg>
  )
}
