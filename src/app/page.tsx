import Hero from '@/components/Hero'
import SearchBar from '@/components/SearchBar'
import CategoryCarousel from '@/components/CategoryCarousel'
import BrandGrid from '@/components/BrandGrid'

export default function Home() {
  return (
    <div className="space-y-12">
      <Hero />
      <SearchBar />
      <CategoryCarousel />
      <BrandGrid />
    </div>
  )
}
