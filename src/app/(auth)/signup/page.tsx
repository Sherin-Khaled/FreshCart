'use client'
import { api } from '@/lib/axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import Link from 'next/link'
import axios from 'axios'
import { useState } from 'react'

export default function SignUpPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const body = {
      name: fd.get('name'),
      email: fd.get('email'),
      password: fd.get('password'),
      rePassword: fd.get('rePassword'),
      phone: fd.get('phone'),
    }
    try {
      setLoading(true)
      const { data } = await api.post('/auth/signup', body)
      setLoading(false)
      if (data?.message === 'success') {
        toast.success('Account created. Please sign in.')
        router.push('/signin')
      } else {
        toast.error('Could not sign up. Please try again.')
      }
    } catch (err) {
      setLoading(false)
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        toast.error('This email is already registered. Try signing in.')
      } else {
        toast.error('Signup failed. Please check your inputs.')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white/70 p-6">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <label className="block text-sm font-medium">Name</label>
      <input name="name" className="mb-2 w-full rounded-lg border p-2" required />
      <label className="block text-sm font-medium">Email</label>
      <input name="email" type="email" className="mb-2 w-full rounded-lg border p-2" required />
      <label className="block text-sm font-medium">Phone</label>
      <input name="phone" className="mb-2 w-full rounded-lg border p-2" />
      <label className="block text-sm font-medium">Password</label>
      <input name="password" type="password" className="mb-2 w-full rounded-lg border p-2" required />
      <label className="block text-sm font-medium">Confirm password</label>
      <input name="rePassword" type="password" className="w-full rounded-lg border p-2" required />
      <button type="submit" disabled={loading} className="w-full rounded-lg bg-slate-900 py-2 font-medium text-white disabled:opacity-60">
        {loading ? 'Creating…' : 'Sign up'}
      </button>
      <p className="text-center text-sm">Already have an account? <Link href="/signin" className="text-brand-600 underline">Sign in</Link></p>
    </form>
  )
}
