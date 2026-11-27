import { MEDIA_SLOTS, renderMediaSlot } from './mediaConfig.js';

const TOOLS = {
  paint: {
    slot: 'tool-paint',
    name: '3D Paint',
    tag: 'Core Brush Engine',
    desc: 'Paints directly onto the 3D surface and composites in UV space on the GPU. Strokes wrap cleanly across UV seams with Build-up or Max stamp blending, Wet Mix, and pen-eraser support.',
    specs: [
      { label: 'Secondary Color', value: 'Ctrl + Click' },
      { label: 'Swap / Sample', value: 'X / Shift + X' },
      { label: 'Connect Line', value: 'Shift + Click' },
      { label: 'Pen Eraser', value: 'Flip stylus to erase' },
    ],
    svg: `
      <svg class="plate-svg" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="tp-sphere" cx="42%" cy="36%" r="58%">
            <stop offset="0%" stop-color="#FAF4E8"/>
            <stop offset="70%" stop-color="#EADEC9"/>
            <stop offset="100%" stop-color="#D8C7AD"/>
          </radialGradient>
        </defs>
        <circle cx="320" cy="200" r="142" fill="url(#tp-sphere)" stroke="#231C17" stroke-opacity="0.16" stroke-width="1.5"/>
        <ellipse cx="320" cy="200" rx="142" ry="44" stroke="#231C17" stroke-opacity="0.09" stroke-dasharray="4 5"/>
        <path d="M320 58 C346 130 346 270 320 342" stroke="#C84B24" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 5"/>
        <text x="195" y="102" class="plate-svg__mono">UV ISLAND A</text>
        <text x="368" y="102" class="plate-svg__mono">UV ISLAND B</text>
        <path class="svg-stroke-draw" d="M202 224 C248 164 306 168 338 206 C366 238 408 228 438 184" stroke="#C84B24" stroke-width="28" stroke-linecap="round" stroke-opacity="0.88"/>
        <path class="svg-stroke-draw" d="M202 224 C248 164 306 168 338 206 C366 238 408 228 438 184" stroke="#FBF8F1" stroke-width="4" stroke-linecap="round" stroke-opacity="0.28"/>
        <circle class="svg-float" cx="438" cy="184" r="24" stroke="#231C17" stroke-width="1.5" fill="rgba(200,75,36,0.1)"/>
        <circle class="svg-float" cx="438" cy="184" r="3" fill="#231C17"/>
      </svg>
    `,
  },
  blur: {
    slot: 'tool-blur',
    name: '3D Blur',
    tag: 'Texel-Space Soften',
    desc: 'Softens texture detail in 3D without stalling at UV island borders. Blur Size (0.5–32 texels) reaches across UV seams so edges stay seamless.',
    specs: [
      { label: 'Blur Reach', value: '0.5 – 32.0 texels' },
      { label: 'UV Seams', value: 'Crosses seams cleanly' },
      { label: 'Size / Strength', value: 'F / Shift + F' },
      { label: 'Brush Menu', value: 'Right-Click' },
    ],
    svg: `
      <svg class="plate-svg" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="tb-soft" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#F2E9D8" stop-opacity="0.96"/>
            <stop offset="65%" stop-color="#F2E9D8" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#F2E9D8" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="320" cy="200" r="142" fill="#EFE6D5" stroke="#231C17" stroke-opacity="0.16" stroke-width="1.5"/>
        <g opacity="0.72">
          <rect x="200" y="138" width="240" height="16" rx="8" fill="#1F3B4D" fill-opacity="0.22"/>
          <rect x="190" y="172" width="260" height="18" rx="9" fill="#C84B24" fill-opacity="0.26"/>
          <rect x="190" y="210" width="260" height="18" rx="9" fill="#1F3B4D" fill-opacity="0.22"/>
          <rect x="206" y="246" width="228" height="16" rx="8" fill="#C9933B" fill-opacity="0.26"/>
        </g>
        <path d="M320 58 V342" stroke="#C84B24" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 5"/>
        <circle class="svg-pulse" cx="320" cy="200" r="68" fill="url(#tb-soft)"/>
        <circle class="svg-float" cx="320" cy="200" r="46" stroke="#1F3B4D" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="278" y="274" class="plate-svg__mono">0.5–32 TEXELS</text>
      </svg>
    `,
  },
  smudge: {
    slot: 'tool-smudge',
    name: '3D Smudge',
    tag: 'Carry & Swirl',
    desc: 'Drags existing pigment along your 3D stroke. Carry controls how far picked-up color travels; Swirl rotates the carried pigment with the stroke direction like real bristles.',
    specs: [
      { label: 'Carry', value: '0.0 (drag) – 1.0 (wet)' },
      { label: 'Swirl', value: 'Rotates with stroke' },
      { label: 'Backface Culling', value: 'Toggleable per session' },
      { label: 'UV Seams', value: 'Seamless surface drag' },
    ],
    svg: `
      <svg class="plate-svg" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="320" cy="200" r="142" fill="#EFE6D5" stroke="#231C17" stroke-opacity="0.16" stroke-width="1.5"/>
        <path d="M320 58 V342" stroke="#C84B24" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="6 5"/>
        <circle cx="236" cy="212" r="36" fill="#1F3B4D" fill-opacity="0.82"/>
        <path class="svg-stroke-draw" d="M236 212 C280 176 322 172 358 198 C394 224 414 214 434 186" stroke="#1F3B4D" stroke-width="26" stroke-linecap="round" stroke-opacity="0.45"/>
        <path class="svg-stroke-draw" d="M244 212 C286 184 326 184 364 202 C392 216 414 206 432 188" stroke="#C9933B" stroke-width="8" stroke-linecap="round" stroke-opacity="0.72"/>
        <circle class="svg-float" cx="434" cy="186" r="22" stroke="#231C17" stroke-width="1.5"/>
        <text x="206" y="276" class="plate-svg__mono">CARRY + SWIRL</text>
      </svg>
    `,
  },
  clone: {
    slot: 'tool-clone',
    name: '3D Clone',
    tag: 'Normal-Aligned Copy',
    desc: 'Ctrl+Click sets a source point viewed straight down its surface normal — so the source does not distort and does not even need to stay in view while you paint.',
    specs: [
      { label: 'Set Source', value: 'Ctrl + Click' },
      { label: 'Rotate Copy', value: 'Ctrl + F in viewport' },
      { label: 'Aligned Mode', value: 'Keeps offset across strokes' },
      { label: 'Preview', value: 'Live source ghost under ring' },
    ],
    svg: `
      <svg class="plate-svg" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="320" cy="200" r="142" fill="#EFE6D5" stroke="#231C17" stroke-opacity="0.16" stroke-width="1.5"/>
        <path d="M320 58 V342" stroke="#C84B24" stroke-opacity="0.4" stroke-width="1.5" stroke-dasharray="6 5"/>
        <g transform="translate(245 178)">
          <circle r="26" fill="#C9933B" fill-opacity="0.88"/>
          <path d="M-14 0 H14 M0 -14 V14" stroke="#1F3B4D" stroke-width="1.75"/>
          <circle r="32" stroke="#1F3B4D" stroke-width="1.25" stroke-dasharray="4 4"/>
        </g>
        <path d="M276 178 C312 152 348 164 368 202" stroke="#1F3B4D" stroke-width="1.5" stroke-dasharray="4 4"/>
        <g transform="translate(392 218)">
          <circle r="26" fill="#C9933B" fill-opacity="0.78"/>
          <circle class="svg-float" r="32" stroke="#231C17" stroke-width="1.5"/>
        </g>
        <text x="208" y="232" class="plate-svg__mono">SOURCE (NORMAL)</text>
        <text x="364" y="274" class="plate-svg__mono">TARGET</text>
      </svg>
    `,
  },
  fill: {
    slot: 'tool-fill',
    name: '3D Fill',
    tag: 'OKLab & 3D Gradients',
    desc: 'Flood-fills across UV seams by perceptual OKLab color similarity, or fills a Face, Mesh Part, UV Island, or Whole Object. Also drags Linear and Radial gradients in Normal or OKLCH blending.',
    specs: [
      { label: 'Regions', value: 'Connected, Similar, Face, Mesh, Island, All' },
      { label: 'Gradients', value: 'Linear & Radial (OKLCH)' },
      { label: 'Snap to Surface', value: '3D surface gradient handles' },
      { label: 'Secondary Color', value: 'Ctrl + Click' },
    ],
    svg: `
      <svg class="plate-svg" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="tf-oklch" x1="180" y1="120" x2="450" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#C84B24" stop-opacity="0.9"/>
            <stop offset="50%" stop-color="#C9933B" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#1F3B4D" stop-opacity="0.9"/>
          </linearGradient>
        </defs>
        <circle cx="320" cy="200" r="142" fill="url(#tf-oklch)" stroke="#231C17" stroke-opacity="0.18" stroke-width="1.5"/>
        <path d="M320 58 V342" stroke="#FBF8F1" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="6 5"/>
        <line x1="232" y1="146" x2="408" y2="254" stroke="#FBF8F1" stroke-width="2"/>
        <circle cx="232" cy="146" r="8" fill="#FBF8F1" stroke="#231C17" stroke-width="1.5"/>
        <circle cx="408" cy="254" r="8" fill="#FBF8F1" stroke="#231C17" stroke-width="1.5"/>
        <text x="252" y="316" class="plate-svg__mono" style="fill:#FBF8F1;">OKLCH GRADIENT</text>
      </svg>
    `,
  },
  mask: {
    slot: 'tool-mask',
    name: '3D Mask',
    tag: 'Non-Destructive Shield',
    desc: 'Paints a greyscale protection mask (Image.bristle_mask) stored per image. Every Bristle tool respects the mask; Show Mask darkens protected areas in the viewport.',
    specs: [
      { label: 'Unmask', value: 'Ctrl + Drag' },
      { label: 'Invert Mask', value: 'Ctrl + I' },
      { label: 'Clear Mask', value: 'Alt + M' },
      { label: 'Storage', value: 'Per-image greyscale mask' },
    ],
    svg: `
      <svg class="plate-svg" viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="320" cy="200" r="142" fill="#EFE6D5" stroke="#231C17" stroke-opacity="0.16" stroke-width="1.5"/>
        <ellipse cx="320" cy="200" rx="86" ry="58" transform="rotate(-14 320 200)" fill="#231C17" fill-opacity="0.34" stroke="#231C17" stroke-opacity="0.45" stroke-dasharray="5 4"/>
        <path class="svg-stroke-draw" d="M210 250 C268 232 372 172 428 148" stroke="#C84B24" stroke-width="22" stroke-linecap="round" stroke-opacity="0.72"/>
        <ellipse cx="320" cy="200" rx="86" ry="58" transform="rotate(-14 320 200)" fill="#231C17" fill-opacity="0.22"/>
        <text x="268" y="205" class="plate-svg__mono" style="fill:#FBF8F1;">PROTECTED</text>
      </svg>
    `,
  },
};

export function initToolsShowcase() {
  const tabs = document.querySelectorAll('[data-tool]');
  const mediaEl = document.getElementById('tool-stage-media');
  const captionEl = document.getElementById('tool-stage-caption');
  const nameEl = document.getElementById('tool-stage-name');
  const tagEl = document.getElementById('tool-stage-tag');
  const descEl = document.getElementById('tool-stage-desc');
  const specsEl = document.getElementById('tool-stage-specs');
  if (!mediaEl || !tabs.length) return;

  function renderTool(key) {
    const data = TOOLS[key];
    if (!data) return;

    mediaEl.classList.add('is-swapping');
    requestAnimationFrame(() => {
      renderMediaSlot(mediaEl, data.slot, data.svg);
      if (captionEl) {
        captionEl.textContent = MEDIA_SLOTS[data.slot]?.caption || '';
      }
      nameEl.textContent = data.name;
      tagEl.textContent = data.tag;
      descEl.textContent = data.desc;
      specsEl.innerHTML = data.specs
        .map(
          (s) => `
        <div class="spec-chip">
          <span class="spec-chip__label">${s.label}</span>
          <span class="spec-chip__val">${s.value}</span>
        </div>`
        )
        .join('');
      requestAnimationFrame(() => mediaEl.classList.remove('is-swapping'));
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderTool(tab.dataset.tool || 'paint');
    });
  });

  renderTool('paint');
}
