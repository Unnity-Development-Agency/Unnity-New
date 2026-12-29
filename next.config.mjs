/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide development-only status badges without suppressing runtime errors.
  devIndicators: false,
  async redirects() {
    return [
      { source: "/services/delhi/:path*", destination: "/services/:path*", permanent: true },
      { source: "/services/web-application-development", destination: "/services/website-development", permanent: true },
      { source: "/services/managed-it-services", destination: "/services", permanent: true },
    ];
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Reclaim compiler memory between route builds on low-memory dev machines.
    turbopackMemoryEviction: "full",
  },
  cacheComponents: true,
  partialPrefetching: true,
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
