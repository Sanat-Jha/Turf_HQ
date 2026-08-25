import type { NextConfig } from "next";

/**
 * GitHub Pages serves this repo from https://sanat-jha.github.io/Turf_HQ/,
 * so every asset needs the /Turf_HQ prefix. Set NEXT_PUBLIC_BASE_PATH at
 * build time (see the `build:pages` script); local dev leaves it empty.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
