'use client'
import { useSession } from 'next-auth/react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import ProductCard from '@/components/ProductCard'
import EmptyAuth from '@/components/EmptyAuth'
import type { WishlistResponse, Product } from '@/interfaces/api'
import toast from 'react-hot-toast'
import Spinner from '@/components/Spinner'

export default function WishlistPage() {
  const { data: session } = useSession()
  const token = session?.accessToken ?? null
  const qc = useQueryClient()

  const { data, isLoading } = useQuery<WishlistResponse>({
    queryKey: ['wishlist', token],
    queryFn: async () => (await api.get<WishlistResponse>('/wishlist', { headers: { token } })).data,
    enabled: !!token,
  })

  const clearAll = useMutation({
    mutationFn: async () => {
      // API has per-item delete; clear by deleting them all
      const items: Product[] = data?.data ?? []
      await Promise.all(items.map((p) => api.delete(`/wishlist/${p._id}`, { headers: { token } })))
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['wishlist'] }); toast('Wishlist cleared') }
  })

  if (!token) return <EmptyAuth message="Please sign in to view your wishlist." />
  if (isLoading) return <Spinner />

  const products: Product[] = data?.data ?? []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My wish list</h1>
        {products.length > 0 && (
          <button onClick={() => clearAll.mutate()} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50">
            Remove all
          </button>
        )}
      </div>
      {products.length === 0 ? (
        <div className="rounded-2xl border bg-white/70 p-8 text-center">No items yet.</div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  )
}
