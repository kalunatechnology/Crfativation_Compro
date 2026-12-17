import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      // Satu versi domain kanonis: craftivation.com -> www.craftivation.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "craftivation.com" }],
        destination: "https://www.craftivation.com/:path*",
        permanent: true,
      },
      // Proteksi subdomain preview Vercel agar tidak pernah menyaingi domain produksi
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<subdomain>.+)\\.vercel\\.app" }],
        destination: "https://www.craftivation.com/:path*",
        permanent: true,
      },
      // Redirect alias URL umum ke 4 halaman pilar resmi
      { source: "/portfolio", destination: "/projects", permanent: true },
      { source: "/works", destination: "/projects", permanent: true },
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/services", destination: "/approach", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // API boleh di-crawl (dipakai merender halaman) tapi jangan di-index.
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Aset statis di-cache lama agar skor performa (Core Web Vitals) lebih baik.
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        // Ikon dan favicon di-cache optimal untuk crawler favicon Google/Bing/Apple
        source: "/:file(favicon.*|icon.*|apple-icon.*|apple-touch-icon.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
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
