import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/webp"], qualities: [75, 85] },
  // Old product addresses that changed or were folded into another page.
  redirects: async () => [
    { source: "/products/air-termination-rod", destination: "/products/passive-lightning-arrester", permanent: true },
    { source: "/products/exothermic-welding-kit", destination: "/products/exothermic-welding-material", permanent: true },
    { source: "/products/:slug(copper-earthing-plate|gi-test-link|copper-gi-earthing-strips|copper-earthing-busbar|aluminium-earth-conductor)", destination: "/products", permanent: true },
    // The printed catalogues were withdrawn; old links and shared PDFs land on the product list.
    { source: "/catalogues/:path*", destination: "/products", permanent: false },
  ],
};

export default nextConfig;
