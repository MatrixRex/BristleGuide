/**
 * Media Slots Configuration for Bristle Guide
 *
 * Drop real Blender 3D captures (.mp4, .webm, .png, .webp) into `public/media/`
 * and set `src: './media/your-file.mp4'` below.
 */

export const MEDIA_SLOTS = {
  hero: {
    src: './media/hero-cover.jpg',
    type: 'image',
    alt: 'Sculpted matte ceramic vessel painted with expressive vermilion, ochre, and Prussian-blue brushstrokes',
  },
  'tool-paint': {
    src: null,
    type: 'video',
    alt: '3D Paint tool painting across UV seams',
  },
  'tool-blur': {
    src: null,
    type: 'video',
    alt: '3D Blur tool softening texture across UV seams',
  },
  'tool-smudge': {
    src: null,
    type: 'video',
    alt: '3D Smudge tool dragging and swirling pigment',
  },
  'tool-clone': {
    src: null,
    type: 'video',
    alt: '3D Clone tool copying surface detail along normal',
  },
  'tool-fill': {
    src: null,
    type: 'video',
    alt: '3D Fill tool flooding OKLab regions and 3D gradients',
  },
  'tool-mask': {
    src: null,
    type: 'video',
    alt: '3D Mask tool painting non-destructive protection',
  },
  'stroke-flow': {
    src: null,
    type: 'video',
    alt: 'StreamLine leash circle, start/end taper, and Airbrush emission',
  },
  'wet-mix': {
    src: null,
    type: 'video',
    alt: 'Wet Mix pigment pickup, triplanar grain, and OKLCH color jitter',
  },
  'stencil-gizmo': {
    src: null,
    type: 'video',
    alt: 'On-screen Stencil transform gizmo and Stamp projection in Blender',
  },
};

/**
 * Renders a media slot into `container` — either a real <video>/<img> when `src`
 * is set, or leaves the inline fallback SVG intact.
 */
export function renderMediaSlot(container, slotKey) {
  const slot = MEDIA_SLOTS[slotKey];
  if (!container || !slot?.src) return;

  if (slot.type === 'video') {
    container.innerHTML = `
      <video class="media-plate__media" autoplay loop muted playsinline aria-label="${slot.alt}">
        <source src="${slot.src}" />
      </video>
    `;
  } else {
    container.innerHTML = `
      <img class="media-plate__media" src="${slot.src}" alt="${slot.alt}" />
    `;
  }
}
