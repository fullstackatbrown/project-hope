import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't auto-generate AGENTS.md / CLAUDE.md when running `next dev`
  agentRules: false,
  experimental: {
    // Put CSS in the page itself, so the first paint does not wait for another request
    inlineCss: true,
  },
  // Leadership used to be its own page. Browsers keep the #team part of old links.
  redirects: async () => [
    { source: '/meet-our-team/leadership', destination: '/meet-our-team', permanent: true },
  ],
  images: {
    // AVIF is noticeably smaller than WebP for the site's photos
    formats: ["image/avif", "image/webp"],
    // Photos uploaded in the Studio
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
};

export default nextConfig;
