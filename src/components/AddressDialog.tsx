'use client'
import { useSession } from 'next-auth/react'
import { api } from '@/lib/axios'
import { useState } from 'react'


export default function AddressDialog({ cartId }: { cartId: string }) {
    const { data: session } = useSession()
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const token = session?.accessToken


    async function onCheckout(formData: FormData) {
        if (!token) return
        setLoading(true)
        try {
            const body = {
                shippingAddress: {
                    details: formData.get('details'),
                    phone: formData.get('phone'),
                    city: formData.get('city')
                }
            }
            const origin = window.location.origin
            const { data } = await api.post(`/orders/checkout-session/${cartId}?url=${origin}`, body, { headers: { token } })
            window.location.href = data.session.url
        } finally { setLoading(false) }
    }


    if (!cartId) return null


    return (
        <>
            <button onClick={() => setOpen(true)} className="rounded-full bg-brand-600 px-4 py-2 text-white">Checkout</button>
            {open && (
                <form onSubmit={(e) => { e.preventDefault(); onCheckout(new FormData(e.currentTarget)) }} className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-glass">
                        <h3 className="mb-4 text-lg font-semibold">Shipping address</h3>
                        <div className="space-y-3">
                            <input name="details" required placeholder="Details" className="w-full rounded-lg border p-2" />
                            <input name="phone" required placeholder="Phone" className="w-full rounded-lg border p-2" />
                            <input name="city" required placeholder="City" className="w-full rounded-lg border p-2" />
                        </div>
                        <div className="mt-6 flex justify-end gap-2">
                            <button type="button" onClick={() => setOpen(false)} className="rounded-lg border px-4 py-2">Cancel</button>
                            <button disabled={loading} className="rounded-lg bg-slate-900 px-4 py-2 text-white">{loading ? '…' : 'Pay with Stripe'}</button>
                        </div>
                    </div>
                </form>
            )}
        </>
    )
}