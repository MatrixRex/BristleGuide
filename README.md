# Bristle — The Painter's Sketchbook Guide

An interactive, warm painterly sketchbook guide for **Bristle**, the 3D texture paint brush engine for Blender 5.2+.

## Local Development

```bash
pnpm install
pnpm dev
```

Vite provides instant Hot Module Replacement (HMR) while you edit `index.html`, `src/styles/`, or `src/scripts/`.

## Production Build

```bash
pnpm build
pnpm preview
```

Outputs a self-contained static site into `dist/`.

## Hosting on GitHub Pages

1. Push this repository to a public GitHub repository with `main` as the default branch.
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and publishes `dist/` via `.github/workflows/deploy.yml`.
