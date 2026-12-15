import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    turbopackBuild: false,
  },
  // Ensure sample story JSON files are included in serverless function bundles.
  // Without this, fs.readFileSync calls in lib/sample-stories/index.ts may not
  // find the JSON files at runtime on Vercel.
  // Temporary (307) redirects. Next keeps the query string, so UTMs and fbclid survive.
  // /pricing, /faq and /safety go to the matching homepage sections until they
  // have pages of their own. /safety lands on "For the grown-ups" (id="safety").
  // /download and /get go to the /app smart link.
  async redirects() {
    return [
      { source: '/pricing', destination: '/#pricing', permanent: false },
      { source: '/faq', destination: '/#faq', permanent: false },
      { source: '/safety', destination: '/#safety', permanent: false },
      { source: '/download', destination: '/app', permanent: false },
      { source: '/get', destination: '/app', permanent: false },
    ];
  },
  outputFileTracingIncludes: {
    "/api/generate-story": ["./lib/sample-stories/**/*.json"],
  },
};

export default nextConfig;
