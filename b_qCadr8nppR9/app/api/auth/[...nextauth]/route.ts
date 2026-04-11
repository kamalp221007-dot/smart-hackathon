import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { supabase } from '@/lib/supabaseClient'
import { getProfileByEmail } from '@/server/authRoutes'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const normalizedEmail = credentials.email.toLowerCase().trim()
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password: credentials.password,
        })

        if (error || !data?.user) {
          return null
        }

        const profile = await getProfileByEmail(normalizedEmail)
        const role = profile.data?.role ?? 'client'
        const name = profile.data?.full_name ?? data.user.email ?? 'Freeklix User'

        return {
          id: data.user.id,
          email: data.user.email || normalizedEmail,
          name,
          role,
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.otpVerified = false // Require OTP verification
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role as 'client' | 'professional'
        session.user.otpVerified = token.otpVerified as boolean
      }
      return session
    },
  },
  pages: {
    signIn: '/auth/signin',
    signUp: '/auth/signup',
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }