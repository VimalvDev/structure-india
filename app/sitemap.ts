import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { company, nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", "/metal-prices", "/talk-to-our-engineers", ...[...company, ...nav].map((n) => n.href), ...products.map((p) => `/products/${p.slug}`), "/privacy-policy", "/terms"].map((p) => ({ url: `${site.url}${p}` }));
}
