## Development

Start the dev server from the repo root:

```sh
npm run dev
```

Then open `http://localhost:4321`.

Other commands:

```sh
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run check     # type-check all Astro/TS files
npm run astro     # pass-through to the Astro CLI
```

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)

## Repository conventions

- Design tokens and component patterns: `docs/standards/frontend.md`.
- Blog thumbnail palette/style: `docs/standards/blog-thumbnails.md`.
- Portfolio facts live in `src/data/portfolio.ts` — import them, don't hardcode.
- Keep content blocks static-first; enhance with vanilla JS instead of adding a
  client-side framework.
