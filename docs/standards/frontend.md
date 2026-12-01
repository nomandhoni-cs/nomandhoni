# Frontend Standard

The design system and conventions for this site. Read this before adding a route or
component so new pages match the existing ones.

## 1. Stack

- **Astro 7**, fully static output. There is no client framework runtime — interactive
  bits (copy-email, share, work filter) are progressive-enhancement vanilla JS.
- **Cloudflare Workers** adapter (`@astrojs/cloudflare`).
- **MDX** for blog posts, **@astrojs/rss** for the feed, **@astrojs/sitemap** for SEO.
- No Tailwind — styling is hand-written CSS with custom properties in `src/styles/global.css`.

Commands:

```sh
npm run dev       # dev server (scripts/run-astro.mjs shim for the Node version guard)
npm run build     # production build to dist/
npm run preview   # preview the production build
```

## 2. Design tokens

Defined in `src/styles/global.css` (` :root `). Never hardcode these values in components.

### Color

| Variable | Value | Usage |
| --- | --- | --- |
| `--bg` | `#ffffff` | Page background |
| `--bg-subtle` | `#f6f5f2` | Cards, chips, table striping, code blocks |
| `--ink` | `#111111` | Headings, body text, primary buttons |
| `--muted` | `#6b6b66` | Secondary text, dates, meta |
| `--line` | `#e7e5e0` | Hairlines, borders, dividers |
| `--accent` | `#d63a1c` | Eyebrows, links on hover, active states, focal marks |
| `--accent-ink` | `#ffffff` | Text/icons on accent fills |
| `--accent-weak` | `#fbeae5` | Faint accent tint for pills/backgrounds |
| `--box-shadow` | `0 1px 2px rgba(17,17,17,.04), 0 12px 30px rgba(17,17,17,.07)` | Cards, portraits, sticky menu |

Contrast: `--ink`, `--muted`, and `--accent` all meet WCAG AA on `--bg`. Do not introduce
a new text color without checking contrast on white.

### Type

- Headings: `--font-heading` = **Space Mono** (700), `letter-spacing: -0.01em`, `line-height: 1.1`, `text-wrap: balance`.
- Body: `--font-body` = **Plus Jakarta Sans** (400/500/600/700), `line-height: 1.7`, `font-size: 1.0625rem`.
- Fonts are loaded from Google Fonts in `BaseHead.astro` (preconnect + stylesheet). Do not
  self-host unless the CDN is unavailable.

Scale (global.css):

| Element | Size |
| --- | --- |
| `h1` | `3.052em` |
| `h2` | `2.441em` |
| `h3` | `1.563em` |
| `h4` | `1.25em` |
| body | `1.0625rem` / `1.7` |

Display headings on pages use fluid clamps instead, e.g.
`clamp(2.4rem, 1.7rem + 3.5vw, 4rem)`.

### Spacing & radii

- Space scale: `0.25 / 0.4 / 0.5 / 0.6 / 0.75 / 1 / 1.25 / 1.5 / 2 / 3 / 4 / 5rem`.
- Section padding: `clamp(2.5rem, 1.5rem + 3vw, 4rem)` block.
- Section head margin-bottom: `2rem`.
- Radii: `8px` images/code, `12px` cards, `16px` large cards/portraits, `999px` pills/buttons.
- Hairlines: `1px solid var(--line)`; use `border-block-end` between sections.

## 3. Layout primitives

- Page container: `max-width: 1080px`, centered, padding `1.25rem`.
- Blog prose: `max-width: 720px`; post header `760px`.
- Sticky header: `min-height: 64px`, translucent white + blur, `border-bottom: 1px solid var(--line)`.
- `html { scroll-behavior: smooth; scroll-padding-top: 5rem; }` — account for the sticky header on anchor links.
- Breakpoints: `720px` (type/header), `760px` (grids/hero), `900px` (mobile nav).

### Section pattern

```astro
<section class="section" id="experience" aria-labelledby="experience-heading">
  <header class="section__head">
    <p class="eyebrow">01 — Experience</p>
    <h2 id="experience-heading">Where I&rsquo;ve worked</h2>
  </header>
  ...
</section>
```

- `.section` gets the bottom hairline and vertical rhythm.
- `.eyebrow` is the numbered label: Space Mono, `0.72rem`, uppercase, `letter-spacing: 0.14em`, `--accent`.
- `.section:last-of-type` drops the bottom border.

## 4. Components

### Buttons (global.css)

- `.btn` — solid ink pill (`.btn--solid` is the same look; use it for the primary action).
- `.btn--ghost` — transparent with a hairline border.
- Hover/focus: accent background + border, `outline: 2px solid var(--accent)` on `:focus-visible`.

### Chips / tags

- `.wf__tag`, `.post__tags li`, `.post-card__category`: Space Mono, `0.7–0.78rem`, uppercase,
  `letter-spacing: 0.04–0.08em`, `--muted` text, `--bg-subtle` fill, hairline border, pill radius.
- `.wf__chip` (filter): pill; active state is ink fill + white text.

### Cards

- `.card` / `.post-card` / `.edu`: `border: 1px solid var(--line)`, radius `12–16px`,
  background `--bg` or `--bg-subtle`, `padding: 1.25–1.5rem`.
- Hover: `box-shadow: var(--box-shadow)`; images may scale `1.02`.

### Timeline (experience)

- `ol.timeline` with hairline-separated `.role` items.
- Each row: `.role__head` (title + dates), `.role__org` (accent link), optional `.role__repo`.
- Dates are right-aligned on desktop, stacked on mobile.

### Social links

- `src/components/SocialLinks.astro` renders the icon list; update the `socials` array there.
- Icons are inline SVG at `18px` with a `36px` hit area, `currentColor`, `aria-label` per link.

### Share buttons

- `src/components/react/ShareButtons.tsx` with props `url`, `title`, `description?`, `compact?`.
- Full bar for post pages, `compact` icon row for cards.
- Always pass an absolute canonical URL (see §6).

## 5. Content & data

- Portfolio facts live in `src/data/portfolio.ts` — do not duplicate them in pages.
- Blog posts live in `src/content/blog/*.md` and are typed by `src/content.config.ts`.
- Post frontmatter: `title`, `description`, `pubDate`, `updatedDate?`, `heroImage?`,
  `category?`, `tags?`.
- Thumbnails follow `docs/standards/blog-thumbnails.md`.

## 6. Static-first blocks (important)

Every content block is static HTML rendered by Astro. Interactivity is layered on with
small vanilla scripts — no React, no client framework runtime.

- **Copy-email**: `src/components/CopyEmail.astro` renders a real `<button>`; the script
  in `BaseHead.astro` performs the clipboard copy and swaps the label. A `<noscript>`
  mailto link is included.
- **Share bar**: `src/components/ShareButtons.astro` renders real `<a>` links for X,
  LinkedIn, Facebook, WhatsApp, and Telegram. Copy-to-clipboard and the native share
  sheet are enhancements; the native button is `hidden` until the Web Share API exists.
- **Work filter**: `src/components/WorkFilter.astro` renders chips with `data-filter`;
  a delegated click handler toggles the `hidden` attribute on `[data-wf-item]` elements.
  The project list itself is static HTML.

Rules for new interactive behavior:

- Keep the markup static and usable without JS; enhance it.
- Use event delegation from a single script (the `BaseHead` script for copy/share, or a
  component-local `<script>` for component-specific behavior).
- Never put portfolio/blog content inside a JS-only block — no-JS and SSR must still
  show the content.
- Prefer `hidden` / `aria-pressed` / `is-active` over inline styles.

## 7. SEO & metadata

- Every page renders `BaseHead` with `title`, `description`, optional `image`, and
  `type` (`website` | `article`).
- Canonical/OG/RSS/sitemap use `site` from `astro.config.mjs`
  (`https://creator.blinkeye.app`). Change it there if the domain changes.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Images: use `astro:assets` `<Image>` with explicit `width`/`height`; decorative images
  get `alt=""`, meaningful images get descriptive `alt`.

## 8. Accessibility checklist

- One `<h1>` per page; headings in order.
- The first focusable element is a skip link to `#main`; every page's `<main>` has `id="main"`.
- Interactive elements are real `<button>`/`<a>` with visible `:focus-visible` outlines
  (a global `:focus-visible` rule in `global.css` covers anything a component misses).
- Icon-only controls have `aria-label`/`title`.
- Don't rely on color alone (accent is always paired with text or an icon).
- Respect `prefers-reduced-motion` for any future animation.

## 9. Adding a new route — checklist

1. Create `src/pages/<route>.astro` with `<Header />` and `<Footer />`.
2. Add `<BaseHead title description />` and a `<main>` with a max-width container.
3. Use the section pattern (eyebrow + h2 + hairline) and existing classes.
4. Pull data from `src/data/portfolio.ts` or `getCollection('blog')` — don't inline facts.
5. Add nav entry in `src/components/Header.astro` only if it is a top-level destination.
6. Responsive: check `760px` and `900px` breakpoints; add mobile rules where grids collapse.
7. Run `npm run build` and verify `200`s for the new route.

## 10. File map

```text
src/
├── assets/            # images, fonts, generated blog thumbnails
├── components/        # Astro components (static-first; vanilla enhancements)
├── content/blog/      # markdown posts
├── data/portfolio.ts  # single source of truth for résumé data
├── layouts/           # BlogPost.astro
├── pages/             # routes
├── styles/global.css  # design tokens + base elements + buttons
└── consts.ts          # site title/description
docs/standards/        # this file + blog-thumbnails.md
```
