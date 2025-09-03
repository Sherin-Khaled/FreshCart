'use client'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'

export default function ForgotPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email')
    await api.post('/auth/forgotPasswords', { email })
    toast.success('Reset code sent to your email')
  }
  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white/70 p-6">
      <h1 className="text-2xl font-semibold">Forgot password</h1>
      <input name="email" type="email" placeholder="Your email" className="w-full rounded-lg border p-2" required />
      <button className="w-full rounded-lg bg-brand-600 py-2 font-medium text-white">Send code</button>
    </form>
  )
}
