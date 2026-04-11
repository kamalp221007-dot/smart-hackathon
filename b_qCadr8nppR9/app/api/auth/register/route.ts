import { NextResponse } from 'next/server'
import { createSupabaseUser, createUserProfile } from '@/server/authRoutes'
import type { UserRole } from '@/lib/types'

type RegisterBody = {
  name: string
  email: string
  password: string
  role: UserRole
}

export async function POST(req: Request) {
  const body: RegisterBody = await req.json()

  if (!body.name || !body.email || !body.password || !body.role) {
    return NextResponse.json({ message: 'All fields are required.' }, { status: 400 })
  }

  const normalizedEmail = body.email.toLowerCase().trim()

  if (!['client', 'professional'].includes(body.role)) {
    return NextResponse.json({ message: 'Invalid role selected.' }, { status: 400 })
  }

  const { data: createdUser, error: createError } = await createSupabaseUser({
    email: normalizedEmail,
    password: body.password,
    fullName: body.name,
    role: body.role,
  })

  if (createError || !createdUser?.user) {
    return NextResponse.json(
      { message: createError?.message || 'Unable to create account. Please try again.' },
      { status: 400 }
    )
  }

  const userId = createdUser.user.id
  const { error: profileError } = await createUserProfile({
    id: userId,
    fullName: body.name,
    email: normalizedEmail,
    role: body.role,
  })

  if (profileError) {
    return NextResponse.json(
      { message: profileError.message || 'Unable to create user profile.' },
      { status: 500 }
    )
  }

  return NextResponse.json({ ok: true }, { status: 201 })
}
