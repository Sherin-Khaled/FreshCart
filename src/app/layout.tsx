import './globals.css'
import QueryProvider from '@/components/providers/QueryProvider'
import SessionProviderWrapper from '@/components/providers/SessionProviderWrapper'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Toaster } from 'react-hot-toast'


export const metadata = { title: 'Fresh Cart', description: 'Next.js Ecommerce' }


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-white text-slate-800">
        <SessionProviderWrapper>
          <QueryProvider>
            <Navbar />
            <main className="container mx-auto px-4 pb-16 pt-8">{children}</main>
            <Footer />
            <Toaster position="top-center" />
          </QueryProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  )
}