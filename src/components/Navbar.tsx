'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { ShoppingCart, Heart } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import { useEffect, useState } from 'react'

function Badge({ count }: { count: number }) {
  if (!count) return null
  return (
    <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-xs font-bold text-white">
      {count}
    </span>
  )
}

export default function Navbar() {
  const { data: session } = useSession()
  const token = session?.accessToken

  const { data: wl } = useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => (await api.get('/wishlist', { headers: { token } })).data,
    enabled: !!token,
  })
  const { data: cart } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => (await api.get('/cart', { headers: { token } })).data,
    enabled: !!token,
  })

  const wlCount = (wl?.data ?? []).length
  const cartCount = cart?.numOfCartItems ?? 0

  const [bump, setBump] = useState(false)
  useEffect(() => {
    if (!token) return
    setBump(true)
    const t = setTimeout(() => setBump(false), 500)
    return () => clearTimeout(t)
  }, [wlCount, token])

  return (
    <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold text-2xl">
          fresh <span className="text-brand-600">cart</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <Link href="/products">Products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/brands">Brands</Link>

          <Link href="/wishlist" className="relative" aria-label="wishlist">
            <Heart className={`${wlCount > 0 ? 'fill-rose-600 text-rose-600' : ''} h-5 w-5 ${bump ? 'animate-bounce' : ''}`} />
            <Badge count={wlCount} />
          </Link>

          <Link href="/cart" className="relative" aria-label="cart">
            <ShoppingCart className="h-5 w-5" />
            <Badge count={cartCount} />
          </Link>

          {session?.user ? (
            <button onClick={() => signOut()} className="rounded-full bg-slate-900 px-3 py-1 text-white">
              log out
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/signin" className="rounded-full bg-brand-600 px-3 py-1 text-white">log in</Link>
              <Link href="/signup" className="rounded-full border px-3 py-1">sign up</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
