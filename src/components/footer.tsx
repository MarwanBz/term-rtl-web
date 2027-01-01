import { repo } from '@/lib/links'

export function Footer() {
  return (
    <footer className="border-t">
      <div className="wrap flex flex-wrap gap-x-7 py-6">
        <a href={`${repo}/issues`} className="py-2">
          Report a problem
        </a>
        <a href={`${repo}/blob/main/LICENSE`} className="py-2">
          MIT license
        </a>
        <a href="https://bazstudio.dev/" className="py-2">
          Made by Baz Studio
        </a>
      </div>
    </footer>
  )
}
