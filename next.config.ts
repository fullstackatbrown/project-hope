import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't auto-generate AGENTS.md / CLAUDE.md when running `next dev`
  agentRules: false,
  images: {
    // Photos uploaded in the Studio
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
};

export default nextConfig;
