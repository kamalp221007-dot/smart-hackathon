'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { SplashScreen } from '@/components/landing/splash-screen'
import { RoleSelection } from '@/components/landing/role-selection'
import { ThemeToggleSimple } from '@/components/theme-toggle'

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true)
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const hasVerifiedOtp = () => typeof document !== 'undefined' && document.cookie.includes('otpVerified=true')

  useEffect(() => {
    async function checkSession() {
      const { session: userSession } = await getSession()
      setSession(userSession)
      setLoading(false)
    }
    checkSession()
  }, [])

  useEffect(() => {
    if (session && !showSplash && !loading) {
      const verified = hasVerifiedOtp()
      if (verified) {
        // For now, just go to dashboard. You can add role-based routing later
        router.push('/dashboard')
      } else {
        router.push('/auth/otp')
      }
    }
  }, [session, showSplash, loading, router])

  if (loading) {
    return <div>Loading...</div>
  }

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
