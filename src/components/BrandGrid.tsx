'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { getBrands } from '@/lib/fetchers'
import Image from 'next/image'
import Spinner from './Spinner'

type Brand = {
  _id: string
  name: string
  image: string
}

export default function BrandGrid() {
  const { data, isLoading } = useQuery({ queryKey: ['brands'], queryFn: getBrands })
  const brands: Brand[] = data?.data ?? []

  if (isLoading) {
    return (
      <section>
        <h2 className="mb-6 text-2xl font-semibold">All Brands</h2>
        <Spinner />                                   
      </section>
    )
  }


  return (
    <section>
      <h2 className="mb-6 text-2xl font-semibold">All Brands</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {brands.map((b) => (
          <Link
            key={b._id}
            href={`/brands/${b._id}`}                // ← details page
            className="block rounded-2xl border bg-white/70 p-6 text-center shadow-glass transition hover:shadow-lg"
            aria-label={`Open ${b.name} brand`}
          >
            <div className="relative mx-auto h-16 w-40">
              <Image src={b.image} alt={b.name} fill className="object-contain" />
            </div>
            <p className="mt-3 text-slate-600">{b.name}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
