import { type CSSProperties, useEffect, useRef, useState } from 'react'

import after from '@/assets/after.png'
import before from '@/assets/before.png'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import './compare.css'

const shots = [
  {
    side: 'before',
    at: 100,
    label: 'Before',
    src: before,
    alt: 'Claude Code without term-rtl. The Arabic runs backwards and its letters are broken apart.',
  },
  {
    side: 'after',
    at: 0,
    label: 'With term-rtl',
    src: after,
    alt: 'The same reply with term-rtl. The Arabic is joined, in the right order and aligned to the right.',
  },
]

// Leaves every fixed line whole while the broken ones still show beside them.
const REST = 45

export function Compare() {
  const root = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(100)
  const [glide, setGlide] = useState(false)

  function show(next: number, smooth: boolean) {
    setGlide(smooth)
    setAt(next)
  }

  // Start broken, then let the fix sweep in from the right, the way Arabic reads.
  useEffect(() => {
    let timer = 0
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        seen.disconnect()
        timer = window.setTimeout(() => {
          setGlide(true)
          setAt((now) => (now === 100 ? REST : now))
        }, 700)
      },
      { threshold: 0.3 },
    )
    if (root.current) seen.observe(root.current)
    return () => {
      seen.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return (
    <div ref={root} className={cn('compare', glide && 'glide')} style={{ '--at': `${at}%` } as CSSProperties}>
      <div className="ends">
        {shots.map((shot) => (
          <Button
            key={shot.side}
            variant={at === shot.at ? 'default' : 'outline'}
            className="h-11 px-4 text-[0.9375rem] dark:not-aria-pressed:not-hover:bg-transparent"
            aria-pressed={at === shot.at}
            onClick={() => show(shot.at, true)}
          >
            {shot.label}
          </Button>
        ))}
      </div>
      {shots.map((shot) => (
        <figure key={shot.side} className={shot.side}>
          <figcaption className="mb-2 font-medium">{shot.label}</figcaption>
          <div className="frame">
            <a href={shot.src}>
              <img src={shot.src} width={1520} height={1096} alt={shot.alt} />
            </a>
          </div>
        </figure>
      ))}
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(event) => show(event.target.valueAsNumber, false)}
        aria-label="Compare before and with term-rtl"
        aria-valuetext={`${100 - at}% of the window shown with term-rtl`}
      />
      <div className="handle" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="24" fill="var(--brand)" />
          <path d="m18 16-8 8 8 8m12-16 8 8-8 8" fill="none" stroke="var(--background)" strokeWidth="3.5" />
        </svg>
      </div>
    </div>
  )
}
