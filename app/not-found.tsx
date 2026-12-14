import Link from "next/link"
import EarthMark from "@/components/shared/earth-mark"
import { Reveal } from "@/components/motion/reveal"

export default function NotFound() {
  return (
    <section>
      <Reveal className="container-site flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <EarthMark className="h-6 w-6 text-ash-orange" />
        <p className="mt-6 font-mono text-sm text-ink-faint">404</p>
        <h1 className="mt-3 text-[40px] leading-tight text-ink sm:text-[56px]">This page is not earthed</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-muted">
          The page you are looking for has moved or does not exist.
        </p>
        <div className="mt-10 flex gap-3">
          <Link href="/" className="btn btn-dark">Home</Link>
          <Link href="/products" className="btn btn-outline">Products</Link>
        </div>
      </Reveal>
    </section>
  )
}
