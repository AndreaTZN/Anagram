import type { NextConfig } from "next";

// Legacy projects with no case page in the rebuild: without an explicit rule,
// the /projects/:slug wildcard would send them to a 404.
const RETIRED_PROJECTS = [
  "aiup",
  "brew",
  "buybox",
  "creative-bot",
  "drop",
  "electra",
  "evolt",
  "gigi",
  "gladia",
  "incard",
  "kard",
  "madomiciliation",
  "nabla",
  "offsquare",
  "omi",
  "qonto",
  "rauva",
  "rayon",
  "shift",
  "shine",
  "spendesk",
  "tmfc",
  "trezy",
  "wave",
];

const nextConfig: NextConfig = {
  transpilePackages: ["next-sanity"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  allowedDevOrigins: ["*.trycloudflare.com"],

  async headers() {
    return [
      {
        source: "/:path*",
        // Disables deprecated `unload` handlers (they block the back/forward cache).
        headers: [{ key: "Permissions-Policy", value: "unload=()" }],
      },
    ];
  },

  async redirects() {
    return [
      // permanent: true → 308, false → 307 (both preserve the HTTP method)

      // Legacy site (anagram.club/sitemap.xml) served /projects/* — the rebuild
      // renamed the section to /works/*. Slugs are unchanged, so a wildcard
      // covers every case page that was kept. The first match wins, so the
      // exceptions must stay above it.
      { source: "/projects", destination: "/works", permanent: true },
      ...RETIRED_PROJECTS.map((slug) => ({
        source: `/projects/${slug}`,
        destination: "/works",
        permanent: true,
      })),
      { source: "/projects/planity-2", destination: "/works/planity", permanent: true },
      { source: "/projects/planity-3", destination: "/works/planity", permanent: true },
      {
        source: "/projects/:slug",
        destination: "/works/:slug",
        permanent: true,
      },

      // Archives is now a tab inside /works, not its own route.
      { source: "/archives", destination: "/works", permanent: true },

      { source: "/index/:slug", destination: "/page/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
