'use client'

import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { useState } from 'react'

export default function SignInPage() {
  const router = useRouter()
  const params = useSearchParams()
  const callbackUrl = params.get('callbackUrl') ?? '/'
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const email = fd.get('email') as string
    const password = fd.get('password') as string
    setLoading(true)
    const res = await signIn('credentials', { email, password, redirect: false })
    setLoading(false)
    if (res?.ok) {
      toast.success('Welcome!')
      router.push(callbackUrl)
    } else {
      // NextAuth puts message in res.error (string), backend gives 401
      toast.error(res?.error || 'Invalid email or password')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white/70 p-6">
      <h1 className="text-2xl font-semibold">Log in</h1>

      <label className="block text-sm font-medium">Email</label>
      <input name="email" type="email" className="mb-2 w-full rounded-lg border p-2" required />

      <label className="block text-sm font-medium">Password</label>
      <input name="password" type="password" className="w-full rounded-lg border p-2" required />

      <div className="flex items-center justify-between">
        <Link href="/forgot" className="text-sm text-brand-600 hover:underline">Forgot password?</Link>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-600 py-2 font-medium text-white disabled:opacity-60"
      >
        {loading ? 'Signing in…' : 'Sign in'}
      </button>

      <p className="text-center text-sm">
        No account? <Link href="/signup" className="text-brand-600 underline">Sign up</Link>
      </p>
    </form>
  )
}
