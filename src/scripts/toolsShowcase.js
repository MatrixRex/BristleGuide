const TOOLS = {
  paint: {
    name: '3D Paint',
    tag: 'Core Brush Engine',
    desc: 'Paints directly onto the 3D surface and composites in UV space on the GPU. Strokes wrap cleanly across UV seams with Build-up or Max stamp blending, Wet Mix, and pen-eraser support.',
    specs: [
      { label: 'Secondary Color', value: 'Ctrl + Click' },
      { label: 'Swap / Sample', value: 'X / Shift + X' },
      { label: 'Connect Line', value: 'Shift + Click' },
      { label: 'Pen Eraser', value: 'Flip stylus to erase' },
    ],
  },
  blur: {
    name: '3D Blur',
    tag: 'Texel-Space Soften',
    desc: 'Softens texture detail in 3D without stalling at UV island borders. Blur Size (0.5–32 texels) reaches across UV seams so edges stay seamless.',
    specs: [
      { label: 'Blur Reach', value: '0.5 – 32.0 texels' },
      { label: 'UV Seams', value: 'Crosses seams cleanly' },
      { label: 'Size / Strength', value: 'F / Shift + F' },
      { label: 'Brush Menu', value: 'Right-Click' },
    ],
  },
  smudge: {
    name: '3D Smudge',
    tag: 'Carry & Swirl',
    desc: 'Drags existing pigment along your 3D stroke. Carry controls how far picked-up color travels; Swirl rotates the carried pigment with the stroke direction like real bristles.',
    specs: [
      { label: 'Carry', value: '0.0 (drag) – 1.0 (wet)' },
      { label: 'Swirl', value: 'Rotates with stroke' },
      { label: 'Backface Culling', value: 'Toggleable per session' },
      { label: 'UV Seams', value: 'Seamless surface drag' },
    ],
  },
  clone: {
    name: '3D Clone',
    tag: 'Normal-Aligned Copy',
    desc: 'Ctrl+Click sets a source point viewed straight down its surface normal — so the source does not distort and does not even need to stay in view while you paint.',
    specs: [
      { label: 'Set Source', value: 'Ctrl + Click' },
      { label: 'Rotate Copy', value: 'Ctrl + F in viewport' },
      { label: 'Aligned Mode', value: 'Keeps offset across strokes' },
      { label: 'Preview', value: 'Live source ghost under ring' },
    ],
  },
  fill: {
    name: '3D Fill',
    tag: 'OKLab & 3D Gradients',
    desc: 'Flood-fills across UV seams by perceptual OKLab color similarity, or fills a Face, Mesh Part, UV Island, or Whole Object. Also drags Linear and Radial gradients in Normal or OKLCH blending.',
    specs: [
      { label: 'Regions', value: 'Connected, Similar, Face, Mesh, Island, All' },
      { label: 'Gradients', value: 'Linear & Radial (OKLCH)' },
      { label: 'Snap to Surface', value: '3D surface gradient handles' },
      { label: 'Secondary Color', value: 'Ctrl + Click' },
    ],
  },
  mask: {
    name: '3D Mask',
    tag: 'Non-Destructive Shield',
    desc: 'Paints a greyscale protection mask (Image.bristle_mask) stored per image. Every Bristle tool respects the mask; Show Mask darkens protected areas in the viewport.',
    specs: [
      { label: 'Unmask', value: 'Ctrl + Drag' },
      { label: 'Invert Mask', value: 'Ctrl + I' },
      { label: 'Clear Mask', value: 'Alt + M' },
      { label: 'Storage', value: 'Per-image greyscale mask' },
    ],
  },
};

export function initToolsShowcase() {
  const tabs = document.querySelectorAll('[data-tool]');
  const nameEl = document.getElementById('tool-stage-name');
  const tagEl = document.getElementById('tool-stage-tag');
  const descEl = document.getElementById('tool-stage-desc');
  const specsEl = document.getElementById('tool-stage-specs');
  const canvas = document.getElementById('tool-stage-canvas');
  if (!canvas || !tabs.length) return;

  const ctx = canvas.getContext('2d');
  let activeTool = 'paint';
  let animId = null;
  let phase = 0;

  function renderMeta(key) {
    const data = TOOLS[key];
    if (!data) return;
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
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawStage() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h) return;

    ctx.clearRect(0, 0, w, h);

    // Draw stylized UV-seam split sphere/surface
    const cx = w * 0.5;
    const cy = h * 0.52;
    const r = Math.min(w, h) * 0.34;

    // Surface base
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#EFE6D5';
    ctx.fill();
    ctx.strokeStyle = 'rgba(35, 28, 23, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // UV Seam dashed line across the middle
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(200, 75, 36, 0.45)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(138, 124, 112, 0.9)';
    ctx.fillText('UV ISLAND A', cx - r + 10, cy - r + 18);
    ctx.fillText('UV ISLAND B', cx + 12, cy - r + 18);

    // Clip to surface for tool effect
    ctx.clip();

    const t = (Math.sin(phase) + 1) * 0.5;
    const px = cx - r * 0.65 + t * r * 1.3;
    const py = cy + Math.sin(t * Math.PI * 2) * r * 0.25;

    if (activeTool === 'paint') {
      for (let i = 0; i <= 28; i++) {
        const f = i / 28;
        if (f > t) break;
        const sx = cx - r * 0.65 + f * r * 1.3;
        const sy = cy + Math.sin(f * Math.PI * 2) * r * 0.25;
        ctx.fillStyle = 'rgba(200, 75, 36, 0.85)';
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (activeTool === 'blur') {
      // Crisp stripes blurred along path
      for (let y = -r; y < r; y += 18) {
        ctx.fillStyle = 'rgba(31, 59, 77, 0.22)';
        ctx.fillRect(cx - r, cy + y, r * 2, 7);
      }
      const grad = ctx.createRadialGradient(px, py, 4, px, py, 34);
      grad.addColorStop(0, 'rgba(239, 230, 213, 0.92)');
      grad.addColorStop(1, 'rgba(239, 230, 213, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, 34, 0, Math.PI * 2);
      ctx.fill();
    } else if (activeTool === 'smudge') {
      ctx.fillStyle = 'rgba(31, 59, 77, 0.72)';
      ctx.beginPath();
      ctx.arc(cx - r * 0.45, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 20; i++) {
        const f = (i / 20) * t;
        const sx = cx - r * 0.45 + f * r * 1.05;
        const sy = cy + Math.sin(f * Math.PI * 2) * 18;
        ctx.fillStyle = `rgba(31, 59, 77, ${0.42 * (1 - f * 0.65)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 16 * (1 - f * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (activeTool === 'clone') {
      const srcX = cx - r * 0.42;
      const srcY = cy - r * 0.15;
      // Source motif
      ctx.fillStyle = 'rgba(201, 147, 59, 0.85)';
      ctx.beginPath();
      ctx.arc(srcX, srcY, 16, 0, Math.PI * 2);
      ctx.fill();
      // Cloned motif across seam
      ctx.fillStyle = `rgba(201, 147, 59, ${0.4 + 0.45 * t})`;
      ctx.beginPath();
      ctx.arc(cx + r * 0.42, cy + r * 0.12, 16, 0, Math.PI * 2);
      ctx.fill();

      // Crosshair on source
      ctx.strokeStyle = '#1F3B4D';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(srcX - 8, srcY);
      ctx.lineTo(srcX + 8, srcY);
      ctx.moveTo(srcX, srcY - 8);
      ctx.lineTo(srcX, srcY + 8);
      ctx.stroke();
    } else if (activeTool === 'fill') {
      const grad = ctx.createLinearGradient(cx - r, cy - r * 0.5, cx + r, cy + r * 0.5);
      grad.addColorStop(0, '#C84B24');
      grad.addColorStop(0.5, '#C9933B');
      grad.addColorStop(1, '#1F3B4D');
      ctx.globalAlpha = 0.25 + 0.65 * t;
      ctx.fillStyle = grad;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.globalAlpha = 1;
    } else if (activeTool === 'mask') {
      ctx.fillStyle = 'rgba(35, 28, 23, 0.36)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, r * 0.55, r * 0.36, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(200, 75, 36, 0.78)';
      ctx.beginPath();
      ctx.arc(px, py, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // Draw brush ring cursor
    if (activeTool !== 'fill') {
      ctx.save();
      ctx.strokeStyle = '#231C17';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    phase += 0.025;
    animId = requestAnimationFrame(drawStage);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeTool = tab.dataset.tool || 'paint';
      renderMeta(activeTool);
    });
  });

  renderMeta(activeTool);
  resize();
  window.addEventListener('resize', resize);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    phase = 1.1;
    drawStage();
    cancelAnimationFrame(animId);
  } else {
    drawStage();
  }
}
