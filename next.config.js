const isDev = process.env.NODE_ENV !== "production";

/*
 * Content Security Policy. Next.js and framer-motion rely on inline styles and
 * a small inline bootstrap script, so 'unsafe-inline' stays; the source
 * allow-lists still restrict where scripts, frames, and images may come from.
 * Calendly needs its assets host for the widget and calendly.com for the iframe.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://assets.calendly.com`,
  "style-src 'self' 'unsafe-inline' https://assets.calendly.com",
  "img-src 'self' data: blob: https://images.unsplash.com https://cdn.sanity.io https://assets.calendly.com https://calendly.com",
  "font-src 'self' data:",
  "frame-src https://calendly.com",
  "connect-src 'self' https://calendly.com https://assets.calendly.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self' https://calendly.com",
  "object-src 'none'",
  "upgrade-insecure-requests",
]
  .filter((d) => !(isDev && d === "upgrade-insecure-requests"))
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets a production build (NEXT_DIST_DIR=.next-prod) coexist with a running `next dev`, which owns .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      // Images uploaded in Sanity Studio.
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

module.exports = nextConfig;
