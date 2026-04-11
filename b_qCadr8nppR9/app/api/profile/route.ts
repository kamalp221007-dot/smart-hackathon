import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { getProfileByEmail } from '@/server/authRoutes'

export async function GET() {
  const cookieStore = cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  }

  const profileResult = await getProfileByEmail(user.email)

  if (profileResult.error || !profileResult.data) {
    return NextResponse.json({ message: 'Profile not found' }, { status: 404 })
  }

  return NextResponse.json({ profile: profileResult.data })
}
