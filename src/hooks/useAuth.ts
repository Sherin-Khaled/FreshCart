'use client'
import { useSession } from 'next-auth/react'
import { decodeToken } from '@/lib/auth'

export function useAuth() {
  const { data: session, status } = useSession()
  const accessToken = session?.accessToken
  const decoded = decodeToken(accessToken)

  return {
    status,                 // 'loading' | 'authenticated' | 'unauthenticated'
    accessToken,
    userId: decoded?.id,    // <-- decoded user id from JWT
    user: session?.user,    // name, email, image
  }
}
