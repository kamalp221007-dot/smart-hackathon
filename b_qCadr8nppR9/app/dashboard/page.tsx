'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2 } from 'lucide-react'

interface UserProfile {
  id: string
  full_name: string
  email: string
  role: string
  created_at: string
}

export default function DashboardPage() {
  const [session, setSession] = useState<any>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function checkSession() {
      const { session: userSession } = await getSession()
      if (!userSession) {
        router.push('/auth/signin')
        return
      }
      setSession(userSession)

      // Fetch profile
      setLoading(true)
      setError('')

      try {
        const response = await fetch('/api/profile')
        const data = await response.json()

        if (!response.ok) {
          setError(data?.message || 'Unable to load profile')
          return
        }

        setProfile(data.profile)
      } catch (error) {
        setError('Unable to load profile. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    checkSession()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-border bg-muted p-10 text-center shadow-lg">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p>Loading your Freeklix dashboard...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 sm:p-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-slate-900/90 p-8 shadow-2xl">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-primary">Freeklix Dashboard</p>
              <h1 className="text-3xl font-semibold">Welcome back, {profile?.full_name ?? session?.user?.name}</h1>
            </div>
            <Badge variant="secondary">Verified login</Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="bg-slate-950/80 border border-slate-800">
              <CardHeader>
                <CardTitle className="text-base">Name</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{profile?.full_name}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-950/80 border border-slate-800">
              <CardHeader>
                <CardTitle className="text-base">Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{profile?.email}</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-950/80 border border-slate-800">
              <CardHeader>
                <CardTitle className="text-base">Status</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Authenticated</p>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm text-slate-400">
              This dashboard loads profile data from Supabase and guarantees secure access only after OTP verification.
            </p>
            <div className="mt-4">
              <Button onClick={() => router.push('/auth/signin')}>Return to Sign In</Button>
            </div>
          </div>

          {error && (
            <div className="rounded-2xl border border-destructive bg-destructive/10 p-4 text-destructive">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
