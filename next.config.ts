import type { NextConfig } from "next";

// Served from https://samirawad24.github.io/hacienda-monaco/ on GitHub Pages,
// so assets need the repo name as a base path in production.
const repo = "hacienda-monaco";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
};

export default nextConfig;
