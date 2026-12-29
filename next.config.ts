import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/webp"], qualities: [75, 85] },
  // frame-ancestors only: stops other sites framing these pages. Scripts and frames (Turnstile) are not restricted.
  headers: async () => [
    { source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
    ] },
  ],
  redirects: async () => [
    // The old production address opens the same page on the real domain. Only this exact host: preview deployments have their own.
    { source: "/:path*", has: [{ type: "host", value: "structure-india.vercel.app" }], destination: "https://www.ashelectrode.com/:path*", permanent: true },
    // Old product addresses that changed or were folded into another page.
    { source: "/products/air-termination-rod", destination: "/products/passive-lightning-arrester", permanent: true },
    { source: "/products/exothermic-welding-kit", destination: "/products/exothermic-welding-material", permanent: true },
    { source: "/products/:slug(copper-earthing-plate|gi-test-link|copper-gi-earthing-strips|copper-earthing-busbar|aluminium-earth-conductor)", destination: "/products", permanent: true },
    // The printed catalogues were withdrawn; old links and shared PDFs land on the product list.
    { source: "/catalogues/:path*", destination: "/products", permanent: false },
  ],
};

export default nextConfig;
