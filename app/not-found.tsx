import { PageTransition } from "@/components/PageTransition";
import { Button, PageHead } from "@/components/ui";

export default function NotFound() {
  return <PageTransition><PageHead title="This page does not exist" text="The address may have changed. The product list is the quickest way back." crumb={[["Not found"]]} art="uflange"><div className="flex flex-wrap gap-3"><Button href="/products" variant="ink">See products</Button><Button href="/contact" variant="line">Contact us</Button></div></PageHead></PageTransition>;
}
