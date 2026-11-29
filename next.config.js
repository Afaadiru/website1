/** @type {import('next').NextConfig} */
if (process.env.NEXTAUTH_URL === "") {
  delete process.env.NEXTAUTH_URL
}

const nextConfig = {
  images: {
    domains: ["images.unsplash.com"],
  },
}

module.exports = nextConfig

