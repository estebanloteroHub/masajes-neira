import type { NextConfig } from "next";

/**
 * Fase 1 (maquetación): export estático para GitHub Pages.
 * Al pasar a hosting con servidor (fase 2, ver docs/arquitectura.md):
 *  - quitar `output`, `basePath` y `trailingSlash`
 *  - activar `cacheComponents: true` y `partialPrefetching: true`
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/masajes-neira" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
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
