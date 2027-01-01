// Runs after both builds: puts the finished page inside dist/index.html.
import { readFile, rm, writeFile } from 'node:fs/promises'

const { html } = await import('../.prerender/prerender.js')
const page = await readFile('dist/index.html', 'utf8')
const slot = '<div id="root"></div>'
if (!page.includes(slot)) throw new Error('dist/index.html has no empty root to fill')
await writeFile('dist/index.html', page.replace(slot, () => `<div id="root">${html}</div>`))
await rm('.prerender', { recursive: true })
