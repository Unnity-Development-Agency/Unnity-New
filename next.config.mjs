/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hide development-only status badges without suppressing runtime errors.
  devIndicators: false,
  async redirects() {
    return [
      { source: "/Services/delhi/:path*", destination: "/Services/:path*", permanent: true },
      { source: "/Services/web-application-development", destination: "/Services/website-development", permanent: true },
      { source: "/Services/managed-it-services", destination: "/Services", permanent: true },
    ];
  },
  /* config options here */
  experimental: {
    agentFeedback: true,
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
