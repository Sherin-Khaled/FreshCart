'use client'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'

export default function VerifyPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const resetCode = fd.get('code')
    const { data } = await api.post('/auth/verifyResetCode', { resetCode })
    if (data?.status === 'Success') toast.success('Code verified. You can reset now.')
    else toast.error('Invalid code.')
  }
  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border bg-white/70 p-6">
      <h1 className="text-2xl font-semibold">Verify code</h1>
      <input name="code" placeholder="Reset code" className="w-full rounded-lg border p-2" required />
      <button className="w-full rounded-lg bg-slate-900 py-2 font-medium text-white">Verify</button>
    </form>
  )
}
