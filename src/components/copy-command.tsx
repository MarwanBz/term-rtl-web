import { useRef, useState } from 'react'

import { Button } from '@/components/ui/button'

const labels = { idle: 'Copy', copied: 'Copied', manual: 'Press ⌘C' }

export function CopyCommand({ command }: { command: string }) {
  const [status, setStatus] = useState<keyof typeof labels>('idle')
  const code = useRef<HTMLElement>(null)
  const timer = useRef(0)

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setStatus('copied')
    } catch {
      // Copying is blocked, so select the line and let the person press Command C.
      if (code.current) getSelection()?.selectAllChildren(code.current)
      setStatus('manual')
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border bg-muted sm:flex-row">
      <pre className="min-w-0 flex-1 px-4 py-4 font-mono text-sm/6 wrap-anywhere whitespace-pre-wrap">
        <code ref={code}>{command}</code>
      </pre>
      <Button
        onClick={copy}
        className="h-12 min-w-28 rounded-none border-0 px-4 text-[0.9375rem] focus-visible:ring-brand focus-visible:ring-inset sm:h-auto"
      >
        {labels[status]}
      </Button>
      <span role="status" className="sr-only">
        {status !== 'idle' && labels[status]}
      </span>
    </div>
  )
}
