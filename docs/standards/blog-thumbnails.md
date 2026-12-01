# Blog Thumbnail Standard

This document is the single source of truth for generating blog post thumbnails with an
AI image generator. Follow it so every new post matches the existing set and can be
recreated later without guessing.

## 1. Brand palette (use these exact values)

| Token | Hex | Usage |
| --- | --- | --- |
| Cream | `#f6f5f2` | Background — always this, never pure white |
| Ink | `#111111` | Primary shapes and line art |
| Vermilion | `#d63a1c` | Single accent — exactly **one** accent element per image |
| Hairline | `#e7e5e0` | Optional thin rules / grids |
| Muted | `#6b6b66` | Secondary shapes (use sparingly) |

Rules:

- Cream background is mandatory. No gradients, no textures, no photorealism.
- Ink is the dominant shape color.
- Vermilion appears **once** per thumbnail as the focal point (one icon, one tile, one
  highlighted element). Never fill large areas with it.
- No pure black (`#000`) and no pure white (`#fff`) fills.

## 2. Style

- Minimal flat vector editorial illustration.
- Clean geometric shapes, thick consistent strokes, rounded corners.
- Generous negative space; subject occupies roughly the center third.
- High contrast, crisp edges, print/editorial feel.
- Subtle dotted grid or thin horizontal rules are allowed as background texture.
- Absolutely no text, letters, numbers, words, logos, watermarks, or people.

## 3. Composition

- Aspect ratio: **16:9** (wide).
- Output size: **1376 × 768** (or 1200 × 675 minimum).
- Focal point on a rule-of-thirds intersection.
- Keep the left/right thirds calm so title text can overlay if ever needed.

## 4. Prompt template

Use this template and replace the bracketed parts:

```
Minimal flat vector editorial thumbnail, wide 16:9 composition, cream off-white
background (#f6f5f2), near-black ink (#111111) shapes, one vermilion red (#d63a1c)
accent. [Describe the subject in 2-3 short clauses, e.g. "a simple city bus in
profile with rows of passenger seat dots, a large modulo percent symbol floating
above, and a short queue of dots waiting at a bus stop"]. [Optional: "a thin road
line underneath"]. Clean geometric shapes, generous negative space, high contrast,
modern editorial illustration. No text, no letters, no words, no numbers, no logos,
no people, no watermark.
```

Negative prompt (if the tool supports it):

```
text, letters, words, numbers, typography, logo, watermark, people, faces, hands,
photorealistic, 3d render, gradient background, pure white background, cluttered
composition
```

## 5. Per-post subject ideas

- Programming / C++ → terminal window, curly braces, a single bug icon, modulo `%` mark.
- Open source → open padlock, code brackets `</>`, laptop + phone + monitor.
- AI / local AI → chip, brain outline, shield, on-device device frames.
- Databases / backend → stacked cylinders, queue of dots, a single lock.
- Product / SaaS → dashboard cards, one highlighted row, an upward arrow.

## 6. File & frontmatter conventions

- Save to `src/assets/blog-thumbnails/<post-slug>.jpg` (kebab-case, matches the post slug).
- Reference it from the post frontmatter:

  ```md
  ---
  title: 'Post title'
  description: 'One-line summary.'
  pubDate: 'June 8 2022'
  heroImage: '../../assets/blog-thumbnails/<post-slug>.jpg'
  category: 'Problem Solving'
  tags: ['C++', 'Programming']
  ---
  ```

- Do not use external image URLs for hero images; keep them local so Astro can optimize them.
- A fallback cover lives at `src/assets/blog-thumbnails/default-cover.jpg` and is used by
  `BaseHead` when a post has no hero image.

## 7. Regenerating / adding a thumbnail

1. Write the post first (or pick an existing slug).
2. Build the prompt from §4 using the subject ideas in §5.
3. Generate the image, save it as `src/assets/blog-thumbnails/<slug>.jpg`.
4. Point `heroImage` at it in the post frontmatter.
5. Run `npm run build` — Astro optimizes the image into `/_astro/*.webp` automatically.

## 8. Existing thumbnails (reference)

| File | Post | Subject |
| --- | --- | --- |
| `open-source-software.jpg` | Open Source Software for Linux, Windows, Mac, and Android | laptop + phone + monitor with code brackets and an open padlock |
| `cpp-transportation-problem.jpg` | Sololearn C++ 'Transportation' Problem | city bus, seat dots, modulo symbol, queue of dots |
| `even-odd-numbers.jpg` | Print Even and Odd Numbers | two columns of tiles split by a divider, one vermilion tile |
| `default-cover.jpg` | Fallback / OG cover | notebook with code brackets, pencil, coffee cup |
