'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'
import { Heart, Check } from 'lucide-react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import type { AxiosError } from 'axios'
import type { Product, WishlistResponse } from '@/interfaces/api'
import { ClipLoader } from 'react-spinners'   // 👈 tiny inline spinner

type Props = { product: Product }

export default function ProductCard({ product }: Props) {
  const { data: session } = useSession()
  const token = session?.accessToken
  const qc = useQueryClient()
  const [justAdded, setJustAdded] = useState(false)

  // --- wishlist state
  const { data: wl } = useQuery<WishlistResponse>({
    queryKey: ['wishlist'],
    queryFn: async () =>
      (await api.get<WishlistResponse>('/wishlist', { headers: { token } })).data,
    enabled: !!token,
  })
  const inWishlist = (wl?.data ?? []).some((i) => i._id === product._id)

  const addWL = useMutation<unknown, AxiosError>({
    mutationFn: () =>
      api.post('/wishlist', { productId: product._id }, { headers: { token } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['wishlist'] })
      toast.success('Added to wishlist')
    },
  })
  const delWL = useMutation<unknown, AxiosError>({
    mutationFn: () =>
      api.delete(`/wishlist/${product._id}`, { headers: { token } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['wishlist'] })
      toast('Removed from wishlist')
    },
  })
  const wlPending = addWL.isPending || delWL.isPending

  const toggleWishlist = () => {
    if (!token) return toast.error('Please sign in to use wishlist')
    inWishlist ? delWL.mutate() : addWL.mutate()
  }

  // --- add to cart
  const addCart = useMutation<unknown, AxiosError>({
    mutationFn: async () =>
      api.post('/cart', { productId: product._id }, { headers: { token } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['cart'] })
      setJustAdded(true)
      toast.success('Added to cart')
      setTimeout(() => setJustAdded(false), 1200)
    },
    onError: () => toast.error('Could not add to cart'),
  })
  const cartPending = addCart.isPending

  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-white/70 p-4 shadow-sm transition hover:shadow-lg">
      {/* image */}
      <Link href={`/products/${product._id}`} className="block relative">
        <div className="relative h-56 w-full overflow-hidden rounded-xl">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* text + heart */}
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs uppercase text-slate-500">{product.category?.name}</p>
          <Link
            href={`/products/${product._id}`}
            className="line-clamp-2 font-medium hover:underline"
          >
            {product.title}
          </Link>
          <p className="mt-1 font-semibold">{product.price} EGP</p>
        </div>

        {/* Heart button with spinner while pending */}
        <button
          onClick={toggleWishlist}
          aria-label="toggle wishlist"
          disabled={wlPending}
          aria-busy={wlPending}
          className="rounded-full p-2 disabled:opacity-50"
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wlPending ? (
            <ClipLoader size={16} color="#e11d48" /> // rose-600
          ) : (
            <Heart
              className={inWishlist ? 'h-5 w-5 fill-rose-600 text-rose-600 cursor-pointer' : 'h-5 w-5'}
            />
          )}
        </button>
      </div>

      {/* slide-up add-to-cart button; shows spinner while pending, then "Added" */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <button 
          onClick={() => {
            if (!token) return toast.error('Please sign in to add to cart')
            addCart.mutate()
          }}
          disabled={cartPending}
          aria-busy={cartPending}
          className={`pointer-events-auto cursor-pointer w-full rounded-lg py-2 font-medium text-white shadow hover:brightness-110 disabled:opacity-70
                      ${justAdded ? 'bg-emerald-600' : 'bg-black'}`}
        >
          {cartPending ? (
            <span className="inline-flex items-center justify-center gap-2">
              <ClipLoader size={16} color="#fff" />
              Processing…
            </span>
          ) : justAdded ? (
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4" /> Added
            </span>
          ) : (
            'Add to cart'
          )}
        </button>
      </div>
    </div>
  )
}
