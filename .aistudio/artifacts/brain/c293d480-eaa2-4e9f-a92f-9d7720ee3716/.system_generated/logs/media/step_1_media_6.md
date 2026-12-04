# Rupesh Huamagain Portfolio

The primary website is the React, Vite, and TypeScript application in
`artifacts/portfolio/`. The repository-root `index.html` is a separate static
portfolio and is not used by the GitHub Pages deployment.

## Run and build the React portfolio

Install dependencies with `pnpm install`, then start the app from the repository
root with `pnpm dev` (or `pnpm run dev:portfolio`). It is served locally at
`http://localhost:5173/`; the development-only admin route is at
`http://localhost:5173/admin`.

Run `pnpm run build:portfolio` to typecheck and build the React app. The output
is `artifacts/portfolio/dist/`. Builds in GitHub Actions use the repository
name as the GitHub Pages project-site base path; local builds use `/`.

The deployment workflow builds only `artifacts/portfolio/`, includes a Pages
fallback for client-side routes, and does not publish the development-only
admin route. Its browser-side password check is not server authentication and
must not be used to protect a public admin panel.

## Separate root static portfolio

The root `index.html`, `styles.css`, `script.js`, and `assets/` remain in the
repository unchanged. `pnpm run build:site` can still package this separate
site into the repository-root `dist/`, but the GitHub Pages workflow does not
deploy it.

In the repository’s **Settings → Pages**, set **Build and deployment → Source**
to **GitHub Actions**.
