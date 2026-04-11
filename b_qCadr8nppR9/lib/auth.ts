import { supabase } from '@/lib/supabaseClient'

export const OTP_COOKIE_NAME = 'otpVerified'

export function setOtpVerifiedCookie() {
  document.cookie = `${OTP_COOKIE_NAME}=true; path=/; max-age=3600`
}

export function clearOtpVerifiedCookie() {
  document.cookie = `${OTP_COOKIE_NAME}=; path=/; max-age=0`
}

export async function signUpUser(email: string, password: string, fullName: string) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })
}

export async function signInWithOtp(email: string) {
  return supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/otp`,
    },
  })
}

export async function verifyOtpCode(email: string, token: string) {
  return supabase.auth.verifyOtp({
    email,
    token,
    type: 'email',
  })
}

export async function getSession() {
  return supabase.auth.getSession()
}

export async function signOutUser() {
  return supabase.auth.signOut()
}
