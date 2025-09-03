'use client'
import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { useSession } from 'next-auth/react'

const QUOTES = [
  'Fresh deals drop daily. Ready to snag your favorite?',
  'Shop smarter, feel better. Your cart is waiting.',
  'From wish to doorstep—let’s make it happen.',
]

export default function Hero() {
  const { data: session } = useSession()
  const name = session?.user?.name ?? 'there'

  const [images, setImages] = useState<string[]>([])
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/categories`, { cache: 'no-store' })
        const json = await res.json()
        const arr = (json?.data ?? []).map((c: any) => c.image as string).slice(0, 8)
        setImages(arr.length ? arr : [
          'https://ecommerce.routemisr.com/Route-Academy-categories/1681511964020.jpeg'
        ])
      } catch {}
    })()
  }, [])

  useEffect(() => {
    if (!images.length) return
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4000)
    return () => clearInterval(t)
  }, [images])

  const src = useMemo(() => images[idx], [images, idx])
  const quote = useMemo(() => QUOTES[idx % QUOTES.length], [idx])

  return (
    <section className="relative h-60 rounded-3xl overflow-hidden bg-slate-900 text-white shadow-glass
                        md:h-80 lg:h-[28rem]">
      {!!src && (
        <Image src={src} alt="Hero" fill className="object-cover opacity-25" priority />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 to-slate-900/20" />
      <div className="relative p-8 md:p-14">
        <h1 className="text-3xl font-semibold md:text-5xl">Hi, {name} 👋</h1>
        <p className="mt-4 max-w-2xl text-slate-200 md:text-lg">{quote}</p>
      </div>
    </section>
  )
}
