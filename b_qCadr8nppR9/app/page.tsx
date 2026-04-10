'use client'

import { useState } from 'react'
import { SplashScreen } from '@/components/landing/splash-screen'
import { RoleSelection } from '@/components/landing/role-selection'
import { ThemeToggleSimple } from '@/components/theme-toggle'

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)

  return (
    <>
      {showSplash && (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      )}
      
      {!showSplash && (
        <div className="relative">
          {/* Theme toggle */}
          <div className="fixed top-4 right-4 z-40">
            <ThemeToggleSimple />
          </div>
          
          <RoleSelection />
        </div>
      )}
    </>
  )
}
