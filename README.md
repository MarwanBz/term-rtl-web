# rtlwrap-web

The landing page for [rtlwrap](https://github.com/MarwanBz/rtlwrap). Live at [rtlwrap.bazstudio.dev](https://rtlwrap.bazstudio.dev). Vite, React, Tailwind and shadcn/ui.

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

The screenshots in `src/assets` are real captures from the rtlwrap repo. `compare.css` lines them up by their exact size, so replace them only as a matching pair.
