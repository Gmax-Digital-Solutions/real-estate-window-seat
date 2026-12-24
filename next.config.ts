import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pins the project root, so a lockfile in a parent folder can't confuse the build.
  turbopack: { root: __dirname },
  // Newer, smaller picture files for browsers that know them.
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            // Which sites may show this one inside a frame (the GMAX Work page does).
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' http://localhost:3000 https://*.vercel.app https://gmaxdigitals.com https://*.gmaxdigitals.com",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
