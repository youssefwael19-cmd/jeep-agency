import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: the hero keeps its transparent background through the optimizer.
    formats: ["image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/ar",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
