# nomandhoni

Personal portfolio and blog of **Abdullah Al Noman** — full-stack software engineer and
founder based in Bangladesh.

Built with **Astro 7** (fully static), **Cloudflare Workers**, and MDX. Styling is
hand-written CSS driven by design tokens in `src/styles/global.css`. Interactive bits
(copy-email, share bar, work filter) are progressive-enhancement vanilla JS — no client
framework runtime.

## Project structure

```text
├── public/                 # favicons
├── src/
│   ├── assets/             # portrait, fonts, generated blog thumbnails
│   ├── components/         # Astro components (static-first)
│   ├── content/blog/       # markdown / MDX posts
│   ├── data/portfolio.ts   # single source of truth for résumé data
│   ├── layouts/            # BlogPost layout
│   ├── pages/              # routes (/, /about, /blog, /blog/[...slug])
│   ├── styles/global.css   # design tokens + base elements + buttons
│   └── consts.ts           # site title / description
├── docs/standards/         # frontend + blog-thumbnail standards
├── astro.config.mjs
└── package.json
```

## Commands

All commands are run from the project root:

| Command         | Action                                      |
| :-------------- | :------------------------------------------ |
| `npm run dev`   | Start the dev server at `localhost:4321`    |
| `npm run build` | Build the production site to `./dist/`      |
| `npm run preview` | Preview the production build             |
| `npm run check` | Type-check every `.astro`/`.ts` file        |

`scripts/run-astro.mjs` is a small shim that bypasses Astro 7's Node `>=22.23.4` version
check on machines that ship a slightly older Node.

## Standards

- `docs/standards/frontend.md` — design tokens, layout primitives, components, and the
  static-first conventions to follow when adding a route.
- `docs/standards/blog-thumbnails.md` — palette, style, prompt template, and file
  conventions for AI-generated blog thumbnails.

## Content

- Blog posts live in `src/content/blog/` and are typed by `src/content.config.ts`.
- Portfolio facts (experience, projects, education, skills) live in
  `src/data/portfolio.ts` — import them, don't duplicate them.
