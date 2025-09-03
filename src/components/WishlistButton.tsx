'use client'
import { Heart } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'


export default function WishlistButton({ productId }: { productId: string }) {
    const { data: session } = useSession()
    const qc = useQueryClient()
    const token = session?.accessToken


    const { data } = useQuery({
        queryKey: ['wishlist'],
        queryFn: async () => {
            if (!token) return { data: [] }
            const { data } = await api.get('/wishlist', { headers: { token } })
            return data
        },
        enabled: !!token,
    })


    const inWishlist = (data?.data ?? []).some((i: any) => i._id === productId)


    const add = useMutation({
        mutationFn: async () => api.post('/wishlist', { productId }, { headers: { token } }),
        onSuccess: () => { toast.success('Added to wishlist'); qc.invalidateQueries({ queryKey: ['wishlist'] }) },
    })
    const remove = useMutation({
        mutationFn: async () => api.delete(`/wishlist/${productId}`, { headers: { token } }),
        onSuccess: () => { toast('Removed from wishlist'); qc.invalidateQueries({ queryKey: ['wishlist'] }) },
    })


    const toggle = () => {
        if (!token) return toast.error('Please sign in')
        if (inWishlist) remove.mutate()
        else add.mutate()
    }


    return (
        <button onClick={toggle} aria-label="toggle wishlist" className="rounded-full p-2 transition-colors">
            <Heart className={inWishlist ? 'fill-rose-500 text-rose-500' : 'text-slate-600'} />
        </button>
    )
}