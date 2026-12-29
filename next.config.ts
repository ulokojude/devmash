import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/**",
      }
    ]
  },
  allowedDevOrigins: ["10.117.148.141"],
  experimental: {
    agentFeedback: false,
    agentUpgrade: false
  },
  cacheComponents: true,
  partialPrefetching: true,
  agentRules: false,
  reactCompiler: true,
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
