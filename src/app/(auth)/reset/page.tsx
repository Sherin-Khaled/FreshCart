'use client'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function ResetPage() {
  const router = useRouter()
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email')
    const newPassword = fd.get('password')
    await api.put('/auth/resetPassword', { email, newPassword })
    toast.success('Password changed. Please sign in.')
    router.push('/signin')
  }
  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white/70 p-6">
      <h1 className="text-2xl font-semibold">Reset password</h1>
      <input name="email" type="email" placeholder="Email" className="w-full rounded-lg border p-2" required />
      <input name="password" type="password" placeholder="New password" className="w-full rounded-lg border p-2" required />
      <button className="w-full rounded-lg bg-brand-600 py-2 font-medium text-white">Reset</button>
    </form>
  )
}
