'use client'
import { useSession } from 'next-auth/react'
import { api } from '@/lib/axios'
import { useEffect, useState } from 'react'
import Spinner from '@/components/Spinner'

export default function CheckoutPage() {
  const { data: session } = useSession()
  const token = session?.accessToken
  const [cartId, setCartId] = useState<string | null>(null)

  useEffect(() => {
    if (!token) return
    ;(async () => {
      const { data } = await api.get('/cart', { headers: { token } })
      setCartId(data?.data?._id ?? null)
    })()
  }, [token])

  async function onCheckout(fd: FormData) {
    if (!token || !cartId) return
    const body = {
      shippingAddress: {
        details: fd.get('details'),
        phone: fd.get('phone'),
        city: fd.get('city'),
      }
    }
    const origin = window.location.origin
    const { data } = await api.post(`/orders/checkout-session/${cartId}?url=${origin}`, body, { headers: { token } })
    window.location.href = data.session.url
  }

  if (!token) return <div className="rounded-xl border bg-white/70 p-6">Please sign in to checkout.</div>
  if (!cartId) return <Spinner/>

  return (
    <form action={onCheckout} className="mx-auto max-w-md space-y-3 rounded-2xl border bg-white/70 p-6">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <input name="details" required placeholder="Details" className="w-full rounded-lg border p-2" />
      <input name="phone" required placeholder="Phone" className="w-full rounded-lg border p-2" />
      <input name="city" required placeholder="City" className="w-full rounded-lg border p-2" />
      <button className="w-full rounded-lg bg-slate-900 cursor-pointer py-2 text-white">Pay with Stripe</button>
    </form>
  )
}
