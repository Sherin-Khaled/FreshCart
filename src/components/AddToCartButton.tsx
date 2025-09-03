'use client'
import { useSession } from 'next-auth/react'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'

export default function AddToCartButton({ productId }: { productId: string }) {
  const { data: session } = useSession()
  const token = session?.accessToken

  async function add() {
    if (!token) { toast.error('Please sign in'); return }
    await api.post('/cart', { productId }, { headers: { token } })
    toast.success('Added to cart')
  }

  return (
    <button onClick={add} className="rounded-lg bg-brand-600 px-4 py-2 text-white">
      Add to cart
    </button>
  )
}
