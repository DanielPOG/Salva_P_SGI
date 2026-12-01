import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/proxy'

export async function proxy(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  
  matcher: [
    '/((?!_next/static|_next/image|api|favicon.ico|.*\\.(?:css|js|map|png|jpg|jpeg|gif|webp|svg|woff2?)$).*)',
  ],
}