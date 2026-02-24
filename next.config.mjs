/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      fallback: [
        { source: "/api/:path*", destination: "http://localhost:4000/:path*" },
      ],
    };
  },
};

export default nextConfig;
