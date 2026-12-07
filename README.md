# ranak.dev

Personal website of Ranak Ghosh, built with Astro 5, Vue 3 islands and UnoCSS.

Based on gambhir.dev by Gambhir Sharma (MIT license).

## Stack

- [Astro](https://astro.build/) 5 with the Vue integration
- [UnoCSS](https://unocss.dev/) for styling
- [Leaflet](https://leafletjs.com/) for the map
- Content collections (MDX/Markdown) for blog posts and notes
- Self-hosted at [www.ranak.dev](https://www.ranak.dev)

## Development

```bash
pnpm install
pnpm dev       # http://localhost:3000
pnpm build     # production build
pnpm preview   # preview the production build
pnpm check     # Astro + TypeScript checks
pnpm lint      # ESLint
```

## Project layout

- `src/pages/` — routes (home, blog, projects, treks, social, mail)
- `src/components/` — Astro and Vue components
- `src/content/blog/` — blog posts, notes and talks
- `src/data/` — treks, map places and reading data
- `src/site-config.ts` — name, description, social links and nav
- `public/` — static assets (images, favicon, OG image)

## Adding content

- Blog posts and notes live in `src/content/blog/`; the folder can stay empty.
- Projects are listed in `src/pages/projects/data.ts`.
- Treks are listed in `src/data/treks/index.ts`. Drop a GPX named
  `<yyyy-mm-dd>-<trek-name>.gpx` into `src/data/treks/gpx/` to have distance and
  elevation computed at build time, or set the numbers by hand.
- Map places are listed in `src/data/map-locations.ts`.

## License

MIT. See [LICENSE](./LICENSE).
