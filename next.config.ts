import type { NextConfig } from "next";

// Static export for GitHub Pages (served at /santa-maria-vodice-v6/)
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/santa-maria-vodice-v6" : "",
  images: { unoptimized: true },
};

export default nextConfig;
