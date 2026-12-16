import type { NextConfig } from "next";

// The site is published as a GitHub Pages project page:
// https://webfoundrr.github.io/portfolio
const basePath = "/portfolio";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages: `npm run build` writes the site to `out/`.
  // Images are served as-is, so local assets should stay optimized (WebP).
  output: "export",
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  trailingSlash: true,
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ekb-na-volnax.ru",
        pathname: "/images/yacht-hero.jpg",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "opengraph.githubassets.com",
      },
    ],
  },
};

export default nextConfig;
