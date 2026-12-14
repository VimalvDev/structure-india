import type { MetadataRoute } from "next"
import { products } from "@/lib/data/products"
import { site } from "@/lib/site"

const pages = ["/", "/products", "/services", "/clients", "/about", "/certifications", "/resources", "/contact"]

/** Generated from route data, so new products appear without editing an XML file. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    ...pages.map((path) => ({
      url: `${site.domain}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...products.map((p) => ({
      url: `${site.domain}/products/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
