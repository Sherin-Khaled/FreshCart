'use client'
import Link from 'next/link'

export default function EmptyAuth({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border bg-white/70 p-8 text-center shadow-glass">
      <p className="mb-4 text-lg font-medium">{message}</p>
      <div className="flex items-center justify-center gap-3">
        <Link href="/signin" className="rounded-lg bg-brand-600 px-4 py-2 font-medium text-white">Go to sign in</Link>
        <Link href="/signup" className="rounded-lg border px-4 py-2 font-medium">Create account</Link>
      </div>
    </div>
  )
}
