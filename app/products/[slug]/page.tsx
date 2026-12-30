import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/PageTransition";
import { ProductView } from "@/components/ProductView";
import { categories, image, productBySlug, products } from "@/lib/products";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return p ? { title: p.meta?.title ?? p.name, description: p.meta?.description ?? p.summary, alternates: { canonical: `/products/${p.slug}` }, openGraph: { images: [image(p.image)] } } : {};
}

export default async function Page({ params }: Props) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.id === p.category)!;
  const crumbs = [["Home", "/"], ["Products", "/products"], [cat.short, `/products#${cat.id}`], [p.name, `/products/${p.slug}`]];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path}` })) };
  return <PageTransition><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><ProductView p={p} /></PageTransition>;
}
