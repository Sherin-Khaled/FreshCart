'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export default function SearchBar({ defaultValue = '' }: { defaultValue?: string }) {
  const [q, setQ] = useState(defaultValue)
  const [dirty, setDirty] = useState(false) // only navigate after user types
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!dirty) return
    const t = setTimeout(() => {
      const term = q.trim()
      const onProducts = pathname.startsWith('/products')

      if (onProducts) {
        // on products: empty shows all; otherwise search
        router.replace(term.length >= 1 ? `/products?q=${encodeURIComponent(term)}` : '/products')
      } else {
        // on home/elsewhere: only navigate if user actually typed ≥2 chars
        if (term.length >= 2) router.push(`/products?q=${encodeURIComponent(term)}`)
      }
    }, 700) // ⏳ give user time to type
    return () => clearTimeout(t)
  }, [q, dirty, pathname, router])

  return (
    <form className="w-full">
      <input
        value={q}
        onChange={(e) => { setDirty(true); setQ(e.target.value) }}
        placeholder="Search products, brands, categories…"
        className="w-full rounded-2xl border px-5 py-3 shadow-sm outline-none focus:ring-2 focus:ring-brand-500"
      />
    </form>
  )
}
