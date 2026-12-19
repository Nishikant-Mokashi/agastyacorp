import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Placeholder stock photos — replace with Agastya's own project photos in /public.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      // Project portfolio photos
      { protocol: "https", hostname: "mconindia.com", pathname: "/wp-content/uploads/**" },
    ],
  },
};

export default nextConfig;
