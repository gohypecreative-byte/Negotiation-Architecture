import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Legacy URLs from the previous template. Each target holds the genuinely
  // equivalent content, so a permanent (308/301) redirect is used rather than a 404.
  async redirects() {
    return [
      { source: "/methodology", destination: "/negotiation-architecture", permanent: true },
      { source: "/methodology/:path*", destination: "/negotiation-architecture", permanent: true },
      { source: "/programs", destination: "/advisory-programmes", permanent: true },
      { source: "/programs/:path*", destination: "/advisory-programmes", permanent: true },
      { source: "/programmes", destination: "/advisory-programmes", permanent: true },
      // Research now lives in the Methodology page's research section.
      { source: "/research", destination: "/negotiation-architecture#research", permanent: true },
      { source: "/research/:path*", destination: "/negotiation-architecture#research", permanent: true },
      // Insights is no longer a page; its three perspectives now live on About.
      { source: "/insights", destination: "/about#perspectives", permanent: true },
      { source: "/insights/:path*", destination: "/about#perspectives", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        // The Vercel staging/development host must never compete with the
        // production domain in search results. Production (negotiationarchitecture.com)
        // is unaffected because this only matches *.vercel.app hosts.
        source: "/:path*",
        has: [{ type: "host", value: "(?<vercelHost>.*\.vercel\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        // Versioned assets can be reused across visits without revalidation.
        // Publish changed frames under a new versioned directory.
        source: "/hero-scroll-v1/:frame.webp",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  images: {
    localPatterns: [
      { pathname: "/**", search: "" },
      // These photo directories use content-version queries to refresh cached edits.
      { pathname: "/website%20pictures%20formal%20and%20informal/**" },
      { pathname: "/images/gallery/**" },
    ],
  },
};

export default nextConfig;
