export function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  const clearBtn = document.getElementById('hero-clear');
  const presetBtns = document.querySelectorAll('[data-hero-preset]');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let preset = 'ink';
  let drawing = false;
  let lastPt = null;
  let introAnimId = null;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSketchGuide();
    playWelcomeStroke();
  }

  function drawSketchGuide() {
    ctx.clearRect(0, 0, width, height);
    // Subtle corner crop marks & sphere wireframe hint like a 3D viewport sketchbook
    ctx.save();
    ctx.strokeStyle = 'rgba(35, 28, 23, 0.08)';
    ctx.lineWidth = 1;
    const cx = width * 0.52;
    const cy = height * 0.5;
    const r = Math.min(width, height) * 0.31;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.34, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.36, r, -0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function stampDab(x, y, angle, t = 0.5) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    if (preset === 'ink') {
      const r = 11 * (0.55 + 0.45 * Math.sin(t * Math.PI));
      const grad = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r);
      grad.addColorStop(0, 'rgba(200, 75, 36, 0.92)');
      grad.addColorStop(0.75, 'rgba(200, 75, 36, 0.72)');
      grad.addColorStop(1, 'rgba(200, 75, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, r, r * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (preset === 'rake') {
      ctx.fillStyle = 'rgba(31, 59, 77, 0.68)';
      const strands = 9;
      for (let i = 0; i < strands; i++) {
        const offset = ((i / (strands - 1)) - 0.5) * 20;
        const size = 1.6 + ((i * 7) % 3) * 0.55;
        ctx.beginPath();
        ctx.arc(0, offset, size, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Wet Mix: ochre + vermilion streak
      const r = 16;
      const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, r);
      grad.addColorStop(0, 'rgba(201, 147, 59, 0.34)');
      grad.addColorStop(0.6, 'rgba(200, 75, 36, 0.18)');
      grad.addColorStop(1, 'rgba(200, 75, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function strokeSegment(x0, y0, x1, y1) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dist = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const step = preset === 'rake' ? 2.5 : 4;
    const steps = Math.max(1, Math.ceil(dist / step));
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      stampDab(x0 + dx * f, y0 + dy * f, angle, 0.5);
    }
  }

  function playWelcomeStroke() {
    if (introAnimId) cancelAnimationFrame(introAnimId);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const points = [];
    const total = 90;
    for (let i = 0; i <= total; i++) {
      const t = i / total;
      const x = width * (0.18 + t * 0.66);
      const y =
        height * 0.52 +
        Math.sin(t * Math.PI * 2.15) * height * 0.16 -
        Math.cos(t * Math.PI) * height * 0.05;
      points.push({ x, y, t });
    }

    if (prefersReduced) {
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        stampDab(b.x, b.y, Math.atan2(b.y - a.y, b.x - a.x), b.t);
      }
      return;
    }

    let idx = 1;
    function stepAnim() {
      const batch = 3;
      for (let k = 0; k < batch && idx < points.length; k++, idx++) {
        const a = points[idx - 1];
        const b = points[idx];
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        const sub = 4;
        for (let s = 0; s < sub; s++) {
          const f = s / sub;
          stampDab(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, ang, b.t);
        }
      }
      if (idx < points.length) {
        introAnimId = requestAnimationFrame(stepAnim);
      }
    }
    introAnimId = requestAnimationFrame(stepAnim);
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (introAnimId) {
      cancelAnimationFrame(introAnimId);
      introAnimId = null;
    }
    canvas.setPointerCapture(e.pointerId);
    drawing = true;
    lastPt = getPos(e);
    stampDab(lastPt.x, lastPt.y, 0, 0.5);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing || !lastPt) return;
    const pt = getPos(e);
    strokeSegment(lastPt.x, lastPt.y, pt.x, pt.y);
    lastPt = pt;
  });

  const endDraw = () => {
    drawing = false;
    lastPt = null;
  };
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      presetBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      preset = btn.dataset.heroPreset || 'ink';
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (introAnimId) cancelAnimationFrame(introAnimId);
      drawSketchGuide();
    });
  }

  resize();
  window.addEventListener('resize', resize);
}
