'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { api } from '@/lib/axios'
import EmptyAuth from '@/components/EmptyAuth'
import type { CartResponse, CartItem } from '@/interfaces/api'
import toast from 'react-hot-toast'
import Spinner from '@/components/Spinner'


export default function CartPage() {
  const { data: session } = useSession()
  const token = session?.accessToken ?? null
  const qc = useQueryClient()

  const { data, isLoading } = useQuery<CartResponse>({
    queryKey: ['cart', token],
    queryFn: async () => (await api.get<CartResponse>('/cart', { headers: { token } })).data,
    enabled: !!token,
  })

  const updateQty = useMutation<unknown, AxiosError, { productId: string; count: number }>({
    mutationFn: ({ productId, count }) =>
      api.put(`/cart/${productId}`, { count }, { headers: { token } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cart'] }),
  })

  const removeOne = useMutation<unknown, AxiosError, string>({
    mutationFn: (productId) => api.delete(`/cart/${productId}`, { headers: { token } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cart'] }),
  })

  const clearCart = useMutation({
    mutationFn: () => api.delete('/cart', { headers: { token } }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['cart'] }); toast('Cart cleared') },
  })

  if (!token) return <EmptyAuth message="Please sign in to view your cart." />
  if (isLoading) return <Spinner />

  const items: CartItem[] = data?.data?.products ?? []
  const total = data?.data?.totalCartPrice ?? 0

  if (!items.length) {
    return (
      <div className="rounded-2xl border bg-white/70 p-8 text-center">
        <p className="mb-3 text-lg font-medium">Your cart is empty.</p>
        <Link href="/products" className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white">Browse products</Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Shopping Bag</h1>
        <button
          onClick={() => clearCart.mutate()}
          className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50"
        >
          Remove all
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white/70 shadow-glass">
        {items.map((it, idx) => {
          const lineTotal = it.price * it.count
          return (
            <div key={it._id} className={`grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 p-5 ${idx !== items.length - 1 ? 'border-b' : ''}`}>
              <div className="relative h-20 w-20 overflow-hidden rounded-xl">
                <Image src={it.product.imageCover} alt={it.product.title} fill className="object-cover" />
              </div>

              <div>
                <p className="text-xs uppercase text-slate-500">{it.product.category?.name}</p>
                <p className="font-medium">{it.product.title}</p>
              </div>

              <div className="text-right font-medium">{it.price} EGP</div>

              <div className="flex items-center justify-end gap-3">
                <div className="inline-flex items-center rounded-lg border">
                  <button
                    onClick={() => updateQty.mutate({ productId: it.product._id, count: Math.max(1, it.count - 1) })}
                    className="px-2 py-1 text-slate-700 cursor-pointer"
                    aria-label="decrease quantity"
                  >−</button>
                  <span className="w-8 text-center">{it.count}</span>
                  <button
                    onClick={() => updateQty.mutate({ productId: it.product._id, count: it.count + 1 })}
                    className="px-2 py-1 text-slate-700 cursor-pointer"
                    aria-label="increase quantity"
                  >+</button>
                </div>
                <div className="w-24 text-right font-semibold text-amber-500">{lineTotal.toFixed(2)} EGP</div>
                <button
                  onClick={() => removeOne.mutate(it.product._id)}
                  className="text-sm text-rose-600 hover:underline cursor-pointer"
                >
                  remove
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between rounded-xl border bg-white/70 p-4">
        <p className="text-lg font-semibold">Total: {total} EGP</p>
        <Link href="/checkout" className="rounded-lg bg-black px-4 py-2 font-medium text-white">Checkout</Link>
      </div>
    </div>
  )
}
