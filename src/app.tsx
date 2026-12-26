import { Compare } from '@/components/compare'
import { Details } from '@/components/details'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'

export function App() {
  return (
    <>
      <main>
        <Hero />
        <section
          aria-label="Before and after"
          className="bg-hero pb-10 text-hero-foreground md:bg-transparent md:bg-linear-to-b md:from-hero md:from-55% md:to-background md:to-55% md:pb-0"
        >
          <div className="wrap">
            <div className="mx-auto max-w-[60rem]">
              <Compare />
              <p className="mt-5 text-hero-muted md:text-muted-foreground">
                Real screenshots of the same Claude Code reply in Ghostty.
              </p>
            </div>
          </div>
        </section>
        <Details />
      </main>
      <Footer />
    </>
  )
}
