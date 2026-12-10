# Doughvinci

Website for Doughvinci bakery, built with [Astro](https://astro.build) and hosted on [Netlify](https://www.netlify.com).

## Develop

Requires Node 22+.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the built site
```

## Deploy

Netlify builds every push to `main` using `netlify.toml`
(`npm run build`, publish `dist/`). Pull requests get deploy previews.

## Structure

```
public/            static files (images, favicon)
src/layouts/       shared page layout
src/pages/         one file per route
src/styles/        global CSS and design tokens
netlify.toml       Netlify build + headers config
```
