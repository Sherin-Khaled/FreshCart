'use client'
import { useSearchParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import ProductCard from '@/components/ProductCard'
import SearchBar from '@/components/SearchBar'
import Spinner from '@/components/Spinner'
import type { ProductsResponse, Product } from '@/interfaces/api'

export default function ProductsPage() {
  const params = useSearchParams()
  const q = (params.get('q') ?? '').trim()

  const { data, isLoading, isError } = useQuery<ProductsResponse>({
    queryKey: ['products', q],
    queryFn: async () => {
      const base = { limit: 24 }
      const hasQuery = q.length >= 1
      const { data } = await api.get<ProductsResponse>('/products', {
        params: hasQuery ? { ...base, keyword: q } : base,
      })
      return data
    },
    staleTime: 30_000,
  })

  return (
    <div className="space-y-6">
      {/* Full-width search on products page */}
      <SearchBar defaultValue={q} />

      <h1 className="text-2xl font-semibold">Products</h1>

      {isLoading && <Spinner />}

      {!isLoading && isError && (
        <div className="rounded-2xl border bg-rose-50 p-6 text-rose-700">
          Couldn’t load products.
        </div>
      )}

      {!isLoading && !isError && (
        <>
          {((data?.data ?? []).length === 0) ? (
            <div className="rounded-2xl border bg-white/70 p-6">No products found.</div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {(data?.data as Product[]).map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </>
      )}
    </div>
  )
}
