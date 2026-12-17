import type { NextConfig } from "next";

const backendOrigin = process.env.BACKEND_PROXY_URL || "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Vercel Services + Deployment Protection can break /_next/image fetches of /public files.
    // Bundled static imports + unoptimized keep images loading on the deployed site.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bsyujayiqclkfxmzvbpb.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Locally, send /api/* to FastAPI. On Vercel, root vercel.json services rewrites handle this.
  async rewrites() {
    if (process.env.VERCEL) return [];
    return [
      {
        source: "/api/:path*",
        destination: `${backendOrigin}/api/:path*`,
      },
    ];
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
