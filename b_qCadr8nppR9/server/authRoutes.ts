import { supabaseAdmin } from '@/lib/supabaseServer'
import type { UserRole } from '@/lib/types'

export type SupabaseUserProfile = {
  id: string
  full_name: string
  email: string
  role: UserRole
  created_at: string
}

export async function createSupabaseUser(options: {
  email: string
  password: string
  fullName: string
  role: UserRole
}) {
  return supabaseAdmin.auth.admin.createUser({
    email: options.email,
    password: options.password,
    email_confirm: true,
    user_metadata: {
      full_name: options.fullName,
      role: options.role,
    },
  })
}

export async function createUserProfile(options: {
  id: string
  fullName: string
  email: string
  role: UserRole
}) {
  return supabaseAdmin.from<SupabaseUserProfile>('users').insert([{
    id: options.id,
    full_name: options.fullName,
    email: options.email,
    role: options.role,
    created_at: new Date().toISOString(),
  }])
}

export async function getProfileByEmail(email: string) {
  return supabaseAdmin
    .from<SupabaseUserProfile>('users')
    .select('*')
    .eq('email', email)
    .single()
}

export async function getProfileById(id: string) {
  return supabaseAdmin
    .from<SupabaseUserProfile>('users')
    .select('*')
    .eq('id', id)
    .single()
}
