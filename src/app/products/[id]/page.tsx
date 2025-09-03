import Image from 'next/image'
import { notFound } from 'next/navigation'
import AddToCartButton from '@/components/AddToCartButton'

const API = process.env.NEXT_PUBLIC_API_BASE

async function getProduct(id: string) {
  const res = await fetch(`${API}/products/${id}`, { cache: 'no-store' })
  if (!res.ok) return null
  const json = await res.json()
  return json?.data ?? null
}

export default async function ProductDetails({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)
  if (!product) notFound()

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border bg-white">
        <Image src={product.imageCover} alt={product.title} fill className="object-cover" />
      </div>

      <div>
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <p className="mt-2 text-slate-600">{product.description}</p>

        <div className="mt-4 flex items-center gap-4">
          <span className="text-xl font-bold">{product.price} EGP</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">
            {product.category?.name} · {product.brand?.name}
          </span>
        </div>

        <div className="mt-6">
          <AddToCartButton productId={product._id} />
        </div>
      </div>
    </div>
  )
}
