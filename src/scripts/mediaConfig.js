/**
 * Media Slots Configuration for Bristle Guide
 *
 * Drop real Blender 3D captures (.mp4, .webm, .png, .webp) into `public/media/`
 * and set `src: './media/your-file.mp4'` below.
 *
 * When `src` is `null`, the guide renders a bespoke animated sketchbook SVG plate.
 */

export const MEDIA_SLOTS = {
  hero: {
    src: null,
    type: 'video',
    alt: 'Bristle 3D brush painting across a UV seam in Blender',
    caption: '3D sphere brush crossing UV islands on the GPU',
  },
  'tool-paint': {
    src: null,
    type: 'video',
    alt: '3D Paint tool painting across UV seams',
    caption: '3D Paint · GPU stamps & blend modes across UV seams',
  },
  'tool-blur': {
    src: null,
    type: 'video',
    alt: '3D Blur tool softening texture across UV seams',
    caption: '3D Blur · Texel-space soften (0.5–32 px) across seams',
  },
  'tool-smudge': {
    src: null,
    type: 'video',
    alt: '3D Smudge tool dragging and swirling pigment',
    caption: '3D Smudge · Carry & Swirl pigment along 3D curves',
  },
  'tool-clone': {
    src: null,
    type: 'video',
    alt: '3D Clone tool copying surface detail along normal',
    caption: '3D Clone · Normal-aligned copy without view distortion',
  },
  'tool-fill': {
    src: null,
    type: 'video',
    alt: '3D Fill tool flooding OKLab regions and 3D gradients',
    caption: '3D Fill · Perceptual OKLab regions & 3D surface gradients',
  },
  'tool-mask': {
    src: null,
    type: 'video',
    alt: '3D Mask tool painting non-destructive protection',
    caption: '3D Mask · Per-image greyscale protection shield',
  },
  'stroke-flow': {
    src: null,
    type: 'video',
    alt: 'StreamLine leash circle, start/end taper, and Airbrush emission',
    caption: 'StreamLine leash, pen-up taper replay & Airbrush emission',
  },
  'wet-mix': {
    src: null,
    type: 'video',
    alt: 'Wet Mix pigment pickup, triplanar grain, and OKLCH color jitter',
    caption: 'Wet Mix pickup, triplanar fixed grain & OKLCH color jitter',
  },
  'stencil-gizmo': {
    src: null,
    type: 'video',
    alt: 'On-screen Stencil transform gizmo and Stamp projection in Blender',
    caption: 'On-screen Stencil gizmo · Move, Scale, Rotate & Stamp',
  },
};

/**
 * Renders a media slot into `container` — either a real <video>/<img> when `src`
 * is set, or the provided fallback editorial SVG markup.
 */
export function renderMediaSlot(container, slotKey, fallbackSvg) {
  const slot = MEDIA_SLOTS[slotKey];
  if (!container) return;

  if (slot?.src) {
    if (slot.type === 'video') {
      container.innerHTML = `
        <video class="media-plate__media" autoplay loop muted playsinline aria-label="${slot.alt}">
          <source src="${slot.src}" />
        </video>
      `;
    } else {
      container.innerHTML = `
        <img class="media-plate__media" src="${slot.src}" alt="${slot.alt}" loading="lazy" />
      `;
    }
    return;
  }

  container.innerHTML = fallbackSvg;
}
