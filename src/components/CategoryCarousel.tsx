'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import Image from 'next/image'
import Spinner from './Spinner'

type Category = {
  _id: string
  name: string
  image: string
}

async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/categories`, {
    cache: 'no-store',
  })
  if (!res.ok) throw new Error('Failed to load categories')
  const json = await res.json()
  return json?.data ?? []
}

export default function CategoryCarousel() {
  const { data: cats = [], isLoading, isError } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  })

  if (isLoading) {
    return (
      <section>
        <h2 className="mb-6 text-2xl font-semibold">Explore categories</h2>
        <Spinner />                                   
      </section>
    )
  }

  if (isError) {
    return (
      <section>
        <h2 className="mb-6 text-2xl font-semibold">Explore categories</h2>
        <p className="rounded-xl border bg-rose-50 p-4 text-rose-700">
          Couldn’t load categories. Please try again.
        </p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="mb-6 text-2xl font-semibold">Explore categories</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {cats.map((c) => (
          <Link
            key={c._id}
            href={`/categories/${c._id}`}            // ← details page
            className="group block rounded-2xl border bg-white/70 p-4 shadow-md transition hover:shadow-lg"
            aria-label={`Open ${c.name} category`}
          >
            <div className="relative mx-auto h-28 w-full overflow-hidden rounded-xl">
              <Image
                src={c.image}
                alt={c.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="mt-3 text-center font-medium">{c.name}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
