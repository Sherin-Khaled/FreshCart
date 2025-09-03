import Image from 'next/image'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_API_BASE

async function getBrand(id: string) {
  const res = await fetch(`${API}/brands/${id}`, { cache: 'no-store' })
  const json = await res.json()
  return json?.data ?? null
}

async function getProductsByBrand(id: string) {
  const res = await fetch(`${API}/products?brand[in]=${id}`, { cache: 'no-store' })
  if (!res.ok) {
    const all = await fetch(`${API}/products?limit=100`, { cache: 'no-store' }).then(r => r.json())
    return (all?.data ?? []).filter((p: any) => p?.brand?._id === id)
  }
  const json = await res.json()
  return json?.data ?? []
}

export default async function BrandDetails({ params }: { params: { id: string } }) {
  const [brand, products] = await Promise.all([
    getBrand(params.id),
    getProductsByBrand(params.id),
  ])

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border bg-white/70 p-6">
        <h1 className="text-2xl font-semibold">{brand?.name ?? 'Brand'}</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p: any) => (
          <Link key={p._id} href={`/products/${p._id}`} className="group rounded-2xl border bg-white/70 p-4">
            <div className="relative h-56 w-full overflow-hidden rounded-xl">
              <Image src={p.imageCover} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div className="mt-3">
              <p className="text-xs uppercase text-slate-500">{p.category?.name}</p>
              <h3 className="line-clamp-2 font-medium">{p.title}</h3>
              <p className="mt-1 font-semibold">{p.price} EGP</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
