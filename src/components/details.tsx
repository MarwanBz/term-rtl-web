import type { ReactNode } from 'react'

import { repo } from '@/lib/links'

const rows: { name: string; text: ReactNode }[] = [
  { name: 'Apps', text: 'Claude Code, OpenCode and Codex.' },
  { name: 'Languages', text: 'Arabic, Persian, Urdu and Hebrew.' },
  {
    name: 'Terminals',
    text: 'Tested in Ghostty. Kitty, Alacritty and WezTerm should work, but are not tested yet. It stays off in VS Code, Terminal.app and iTerm2.',
  },
  {
    name: 'Limits',
    text: (
      <>
        Arabic you select and copy in the terminal comes out reversed.{' '}
        <a href={`${repo}#known-limits`}>See all limits</a>
      </>
    ),
  },
  {
    name: 'Remove it',
    text: (
      <>
        Run <code className="font-mono text-[0.95em]">term-rtl uninstall</code>
      </>
    ),
  },
]

export function Details() {
  return (
    <section className="wrap py-16 md:py-24">
      <h2 className="text-3xl font-semibold tracking-[-0.025em] md:text-4xl">Before you install</h2>
      <dl className="mt-6 md:mt-8">
        {rows.map((row) => (
          <div key={row.name} className="grid gap-1 border-b py-4 last:border-b-0 md:grid-cols-[12rem_1fr]">
            <dt className="font-medium">{row.name}</dt>
            <dd className="max-w-[42rem] text-muted-foreground">{row.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
