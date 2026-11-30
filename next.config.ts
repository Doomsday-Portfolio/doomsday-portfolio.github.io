import type { NextConfig } from "next";

// Static export for GitHub Pages: `next build` writes plain HTML to out/.
// The GitHub data is fetched during the build, a scheduled workflow rebuilds daily.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // GitHub Pages has no image optimizer
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
