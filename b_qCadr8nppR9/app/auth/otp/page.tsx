'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { signInWithOtp, verifyOtpCode, setOtpVerifiedCookie } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Logo } from '@/components/brand/logo'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, ArrowLeft, RefreshCw } from 'lucide-react'

function OTPForm() {
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [otpSent, setOtpSent] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const emailParam = searchParams.get('email')
    if (emailParam) {
      setEmail(emailParam)
    }
  }, [searchParams])

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCooldown])

  useEffect(() => {
    if (!otpSent && email) {
      signInWithOtp(email).then(({ error }) => {
        if (error) {
          setError('Unable to send OTP. Please try again.')
          return
        }
        setMessage('A 6-digit code has been sent to your email.')
        setOtpSent(true)
      })
    }
  }, [otpSent, email])

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return // Only allow single digit

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpString = otp.join('')

    if (!/^[0-9]{6}$/.test(otpString)) {
      setError('Please enter a valid 6-digit code.')
      return
    }

    if (!email) {
      setError('Email not found. Please sign in again.')
      return
    }

    setIsLoading(true)
    setError('')

    const { error: verifyError } = await verifyOtpCode(email, otpString)

    if (verifyError) {
      setError(verifyError.message || 'Invalid OTP. Please try again.')
      setIsLoading(false)
      return
    }

    setOtpVerifiedCookie()
    router.push('/dashboard')
    setIsLoading(false)
  }

  const handleResend = async () => {
    if (resendCooldown > 0 || !email) {
      return
    }

    setError('')
    setMessage('Sending a new code...')
    setOtp(['', '', '', '', '', ''])
    setResendCooldown(30)

    const { error: resendError } = await signInWithOtp(email)
    if (resendError) {
      setError('Unable to resend OTP. Please try again later.')
      return
    }

    setMessage('A new 6-digit code has been sent to your email.')
    inputRefs.current[0]?.focus()
  }

  if (!email) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <Alert variant="destructive">
              <AlertDescription>Email not found. Please sign in again.</AlertDescription>
            </Alert>
            <div className="mt-4 text-center">
              <Link
                href="/auth/signin"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="mr-1 h-3 w-3" />
                Back to Sign In
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo size="lg" />
        </div>

        <Card>
          <CardHeader className="text-center">
            <CardTitle>Verify your email</CardTitle>
            <CardDescription>
              We&apos;ve sent a 6-digit OTP to {email}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {message && (
              <Alert>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-lg font-semibold border-2 border-input rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    required
                  />
                ))}
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Verify OTP
              </Button>
            </form>

            <div className="mt-6 space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Didn&apos;t receive the code?{' '}
                  <button
                    onClick={handleResend}
                    disabled={resendCooldown > 0}
                    className="text-primary hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {resendCooldown > 0 ? (
                      <>
                        <RefreshCw className="inline mr-1 h-3 w-3 animate-spin" />
                        Resend in {resendCooldown}s
                      </>
                    ) : (
                      'Resend OTP'
                    )}
                  </button>
                </p>
              </div>

              <div className="text-center">
                <Link
                  href="/auth/signin"
                  className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="mr-1 h-3 w-3" />
                  Back to Sign In
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function OTPPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OTPForm />
    </Suspense>
  )
}