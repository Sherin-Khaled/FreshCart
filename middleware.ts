// middleware.ts
export { default } from 'next-auth/middleware'

// Protect these routes (redirects unauth users to /signin?callbackUrl=...)
export const config = {
  matcher: ['/cart/:path*', '/wishlist/:path*', '/checkout/:path*'],
}
