import path from "node:path"
import type { NextConfig } from "next"

// Static security headers for every response (GRC skill: NIST SC-8/SC-28, OWASP).
// The Content-Security-Policy is per request, with a nonce, in proxy.ts
// (Next docs: guides/content-security-policy.md).
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
]

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image (Dockerfile at the monorepo root).
  // Tracing starts at the monorepo root so the workspace packages are included.
  output: "standalone",
  outputFileTracingRoot: path.join(process.cwd(), "../.."),
  transpilePackages: ["@workspace/ui", "@workspace/content"],
  poweredByHeader: false,
  images: {
    // Media is self-hosted only (PLAN §6.0): no remote image hosts allowed.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
}

export default nextConfig
