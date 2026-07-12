import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex min-h-[70dvh] items-center bg-[var(--c-coconut-milk)] px-5 pt-24">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-5 text-center">
          <span aria-hidden="true" className="text-5xl">🥥</span>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-[var(--c-palm-deep)]">
            This page went missing
          </h1>
          <p className="font-sans text-base leading-relaxed text-[var(--c-text-warm)]">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to
            something delicious.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center rounded-full bg-[var(--c-palm-deep)] px-7 font-sans text-sm font-semibold text-[var(--c-coconut-milk)] transition-transform hover:-translate-y-0.5"
            >
              Back to home
            </Link>
            <Link
              href="/products"
              className="inline-flex h-12 items-center rounded-full border-[1.5px] border-[var(--c-palm-deep)] px-7 font-sans text-sm font-semibold text-[var(--c-palm-deep)] transition-transform hover:-translate-y-0.5"
            >
              Explore products
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
