import type { NextConfig } from "next";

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
        // Disables `unload` handlers on our pages and, by policy inheritance,
        // inside the Vimeo iframes whose player still registers a deprecated one.
        headers: [{ key: "Permissions-Policy", value: "unload=()" }],
      },
    ];
  },

  async redirects() {
    return [
      // permanent: true → 308, false → 307 (both preserve the HTTP method)

      // Legacy site (anagram.club/sitemap.xml) served /projects/* — the rebuild
      // renamed the section to /works/*. Slugs are unchanged, so a wildcard
      // covers every case page in the old sitemap.
      { source: "/projects", destination: "/works", permanent: true },
      { source: "/projects/gigi", destination: "/works", permanent: true }, // no case page in the rebuild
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
