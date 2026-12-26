import { CopyCommand } from '@/components/copy-command'
import { install, repo } from '@/lib/links'

export function Hero() {
  return (
    <div className="bg-hero text-hero-foreground">
      <header className="wrap flex items-center justify-between py-4">
        <span className="text-xl font-bold">rtlwrap</span>
        <a href={repo} className="py-2">
          GitHub
        </a>
      </header>
      <div className="wrap grid gap-8 pt-8 pb-10 md:grid-cols-[1.15fr_1fr] md:items-end md:gap-14 md:pt-16 md:pb-12">
        <h1 className="text-[clamp(2.3rem,5.4vw,4rem)] leading-[1.06] font-bold tracking-[-0.025em] text-balance">
          Arabic is broken in Claude Code on your Mac. This fixes it.
        </h1>
        <div className="flex flex-col gap-4">
          <p className="text-lg">Paste this in your terminal, then open a new tab.</p>
          <CopyCommand command={install} />
          <p className="text-base text-hero-muted">
            For Macs with Apple silicon. <a href={`${repo}/blob/main/install.sh`}>Read the script</a>
          </p>
        </div>
      </div>
    </div>
  )
}
