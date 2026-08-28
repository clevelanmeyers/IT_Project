/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep Turbopack anchored to the project root so nested folders with their
  // own package manifests cannot change dependency resolution during preview.
  turbopack: {
    root: process.cwd(),
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
