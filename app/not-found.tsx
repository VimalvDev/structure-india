import Link from "next/link";
import { PageTransition } from "@/components/PageTransition";
import { PageHead } from "@/components/ui";

export default function NotFound() {
  return <PageTransition><PageHead title="This page does not exist" text="The address may have changed. The product list is the quickest way back." crumb={[["Not found"]]} art="uflange"><div className="flex flex-wrap gap-3"><Link href="/products" className="btn btn-red">See products</Link><Link href="/contact" className="btn btn-line">Contact us</Link></div></PageHead></PageTransition>;
}
