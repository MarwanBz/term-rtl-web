import { Compare } from '@/components/compare'
import { Details } from '@/components/details'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'

export function App() {
  return (
    <>
      <main>
        <Hero />
        <section aria-label="Before and after" className="wrap">
          <Compare />
          <p className="mt-4 text-muted-foreground">Real screenshots of the same Claude Code reply in Ghostty.</p>
        </section>
        <Details />
      </main>
      <Footer />
    </>
  )
}
