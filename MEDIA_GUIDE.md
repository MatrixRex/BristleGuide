# Bristle Guide — Media & Captures Guide

Every visual plate in this guide automatically displays either a **bespoke animated sketchbook graphic** (default) or your **real Blender 3D video/image capture** once configured.

## How to Add Real Captures

1. Place your `.mp4`, `.webm`, `.png`, or `.webp` files in `public/media/`.
2. Open [`src/scripts/mediaConfig.js`](src/scripts/mediaConfig.js) and set `src` for any slot:

```js
hero: {
  src: './media/hero-3d-paint.mp4',
  type: 'video', // or 'image'
  alt: 'Bristle 3D brush painting across a UV seam in Blender',
  caption: '3D sphere brush crossing UV islands on the GPU',
},
```

3. Run `pnpm dev` to preview with instant HMR, or `pnpm build` for production.

## Media Slots Reference

Recommended aspect ratio: **16:10** (e.g., `1280×800` or `1600×1000`). Keep looping `.mp4`/`.webm` clips short (3–8 seconds, muted, H.264/VP9) for fast loading on GitHub Pages.

| Slot Key | Section | Suggested Capture |
|---|---|---|
| `hero` | Hero Showcase | Painting a expressive stroke across a 3D character/prop in Blender |
| `tool-paint` | Six 3D Tools | `3D Paint` crossing a visible UV seam with Blend modes / Wet Mix |
| `tool-blur` | Six 3D Tools | `3D Blur` softening a sharp painted edge across a UV seam |
| `tool-smudge` | Six 3D Tools | `3D Smudge` dragging & swirling wet pigment with `Swirl` on |
| `tool-clone` | Six 3D Tools | `3D Clone` copying surface detail with `Ctrl+Click` source |
| `tool-fill` | Six 3D Tools | `3D Fill` flooding a Connected Color region or dragging a 3D gradient |
| `tool-mask` | Six 3D Tools | `3D Mask` shielding an area while painting over it |
| `stroke-flow` | Stroke & Pen Feel | StreamLine leash circle + Taper catch-up or Airbrush spray |
| `wet-mix` | Tips, Grain & Wet Mix | Wet Mix blending colors on a 3D surface with Fixed triplanar grain |
| `stencil-gizmo` | Stencil & Surface | Rotating/scaling the Stencil gizmo and clicking Stamp |
