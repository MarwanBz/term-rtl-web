# term-rtl-web

The landing page for [term-rtl](https://github.com/MarwanBz/term-rtl). Live at [term-rtl.bazstudio.dev](https://term-rtl.bazstudio.dev). Vite, React, Tailwind and shadcn/ui.

```sh
pnpm install
pnpm dev
```

`pnpm build` checks the types and writes the site to `dist`.

To publish it to Cloudflare:

```sh
pnpm build && cf deploy ./dist
```

The name and address are in `cloudflare.config.ts`.

The screenshots in `src/assets` are real captures from the term-rtl repo. `compare.css` lines them up by their exact size, so replace them only as a matching pair.
