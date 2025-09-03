// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      // category & brand images from the backend
      { protocol: 'https', hostname: 'ecommerce.routemisr.com' },
      // some product images are hosted on Cloudinary
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      // demo / placeholder images (optional)
      { protocol: 'https', hostname: 'routeegy.github.io' },
    ],
  },
}
export default nextConfig
