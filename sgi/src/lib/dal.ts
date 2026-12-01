// lib/dal.ts
import 'server-only'
import { cache } from 'react'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export interface AdminSession {
  userId: string
  email: string
  role: 'admin'
}


//Verifica que haya una sesión de admin valida, sino redirecciona al login

export const verifyAdminSession = cache(async (): Promise<AdminSession> => {
  const supabase = await createClient()

  const { data: claims, error } = await supabase.auth.getClaims()

  if (error || !claims) {
    redirect('/login')
  }

  if (claims.claims.app_metadata?.role !== 'admin') {
    redirect('/login')
  }

  return {
    userId: claims.claims.sub,
    email: claims.claims.email as string,
    role: 'admin',
  }
})