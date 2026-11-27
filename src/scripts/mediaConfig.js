/**
 * Media Slots Configuration for Bristle Guide
 *
 * Swap any `src` below to your own `.mp4` or `.webm` capture in `public/media/`.
 */

export const MEDIA_SLOTS = {
  hero: {
    src: './media/hero-cover.jpg',
    type: 'image',
    alt: 'Sculpted matte ceramic vessel painted with expressive vermilion, ochre, and Prussian-blue brushstrokes',
  },
  'tool-paint': {
    src: './media/tool-paint.jpg',
    type: 'image',
    alt: 'Matte ivory-clay sphere painted with a bold burnt-vermilion brushstroke across its surface',
  },
  'tool-blur': {
    src: './media/tool-blur.jpg',
    type: 'image',
    alt: 'Sculpted ceramic cylinder with Prussian-blue and ochre bands softened into a smooth blur',
  },
  'tool-smudge': {
    src: './media/tool-smudge.jpg',
    type: 'image',
    alt: 'Curved matte clay sculpture with swirled Prussian-blue and yellow-ochre impasto pigment',
  },
  'tool-clone': {
    src: './media/tool-clone.jpg',
    type: 'image',
    alt: 'Two sculpted clay forms with an identical ochre-and-vermilion motif cloned across them',
  },
  'tool-fill': {
    src: './media/tool-fill.jpg',
    type: 'image',
    alt: 'Sculptural ceramic arch glazed in a smooth vermilion-to-ochre-to-Prussian gradient',
  },
  'tool-mask': {
    src: './media/tool-mask.jpg',
    type: 'image',
    alt: 'Matte clay vessel with a crisp masked edge keeping half pristine ivory clay',
  },
  'stroke-flow': {
    src: './media/stroke-flow.jpg',
    type: 'image',
    alt: 'Smooth sculpted clay wave slab with a tapering vermilion calligraphic brushstroke',
  },
  'wet-mix': {
    src: null,
    type: 'image',
    alt: 'Macro view of wet vermilion, ochre, and Prussian-blue pigment blending over clay tooth',
  },
  'stencil-gizmo': {
    src: null,
    type: 'image',
    alt: 'Matte ivory ceramic vessel with a crisp geometric botanical motif stenciled across its curve',
  },
};

/**
 * Renders a media slot into `container` — either a real <video> or <img>.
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
      <img class="media-plate__media" src="${slot.src}" alt="${slot.alt}" loading="lazy" />
    `;
  }
}
