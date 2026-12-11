@AGENTS.md

## Project

Dough Vinci’s Treats website (baked desserts only — keep copy and menu dessert-focused). Astro (static output), deployed on Netlify from the
`main` branch of github.com/footballjones/doughvinci. Build settings live in
`netlify.toml`.

- Pages: `src/pages/` · Shared layout: `src/layouts/BaseLayout.astro`
- Global styles and color/font tokens: `src/styles/global.css`
- Static files (images, favicon): `public/`

## Content

- The story banner is the top section of `src/pages/index.astro`.
- Menu items are Markdown files in `src/content/menu/` (schema in
  `src/content.config.ts`). Each file becomes `/menu/<file-name>/`.
  Photos go in `public/images/` and are referenced as `image: /images/x.jpg`.
- Palette: sage, pastel pink, creamy tan (tokens in `src/styles/global.css`).
