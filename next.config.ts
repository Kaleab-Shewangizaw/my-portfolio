import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server (.next/standalone) for the Docker image.
  output: "standalone",
  // The site is one page now; the old section pages point to their place on it.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
    ];
  },
};

export default nextConfig;
