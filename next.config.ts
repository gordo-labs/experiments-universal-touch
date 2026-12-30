import type { NextConfig } from "next";

// The site has no server code, so Cloudflare serves it as static files
// (npm run cf:build). Vercel keeps its normal build.
const isCloudflareBuild = process.env.CLOUDFLARE_BUILD === "1";

const nextConfig: NextConfig = {
  ...(isCloudflareBuild ? { output: "export" as const } : {}),
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
