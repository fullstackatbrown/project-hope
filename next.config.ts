import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't auto-generate AGENTS.md / CLAUDE.md when running `next dev`
  agentRules: false,
  experimental: {
    // Put CSS in the page itself, so the first paint does not wait for another request
    inlineCss: true,
  },
  images: {
    // AVIF is noticeably smaller than WebP for the site's photos
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
