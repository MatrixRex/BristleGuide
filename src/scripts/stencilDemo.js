export function initStencilDemo() {
  const canvas = document.getElementById('stencil-canvas');
  const modeBtn = document.getElementById('stencil-mode-btn');
  const flipHBtn = document.getElementById('stencil-flip-h');
  const flipVBtn = document.getElementById('stencil-flip-v');
  const invertBtn = document.getElementById('stencil-invert');
  const stampBtn = document.getElementById('stencil-stamp');
  const resetBtn = document.getElementById('stencil-reset');

  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const state = {
    cx: 0.5,
    cy: 0.52,
    size: 86,
    rotation: -0.12,
    flipX: false,
    flipY: false,
    invert: false,
    mode: 'MASK', // MASK | COLOR
    stamped: [],
  };

  let dragMode = null; // 'MOVE' | 'SCALE' | 'ROTATE'
  let dragStart = null;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function drawStencilGraphic(targetCtx, alpha = 1) {
    targetCtx.save();
    targetCtx.scale(state.flipX ? -1 : 1, state.flipY ? -1 : 1);
    targetCtx.globalAlpha = alpha;

    const primary = state.mode === 'COLOR' ? '#C84B24' : state.invert ? '#FBF8F1' : '#231C17';
    const secondary = state.mode === 'COLOR' ? '#1F3B4D' : state.invert ? '#231C17' : '#C84B24';

    // Stylized botanical/studio emblem
    targetCtx.strokeStyle = primary;
    targetCtx.lineWidth = 4;
    targetCtx.beginPath();
    targetCtx.arc(0, 0, state.size * 0.56, 0, Math.PI * 2);
    targetCtx.stroke();

    targetCtx.fillStyle = secondary;
    for (let i = 0; i < 4; i++) {
      targetCtx.save();
      targetCtx.rotate((i * Math.PI) / 2);
      targetCtx.beginPath();
      targetCtx.ellipse(0, -state.size * 0.32, state.size * 0.14, state.size * 0.28, 0, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    }
    targetCtx.restore();
  }

  function getHandles() {
    const x = state.cx * width;
    const y = state.cy * height;
    const s = state.size;
    const cos = Math.cos(state.rotation);
    const sin = Math.sin(state.rotation);
    const toWorld = (lx, ly) => ({
      x: x + lx * cos - ly * sin,
      y: y + lx * sin + ly * cos,
    });
    return {
      center: { x, y },
      corner: toWorld(s, s),
      rotate: toWorld(0, -s - 28),
    };
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw stylized 3D bust/sphere target
    const mx = width * 0.5;
    const my = height * 0.52;
    const mr = Math.min(width, height) * 0.36;

    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = '#E8DEC9';
    ctx.fill();
    ctx.strokeStyle = 'rgba(35, 28, 23, 0.18)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.clip();

    // Render any stamped projections inside the 3D surface
    for (const st of state.stamped) {
      ctx.save();
      ctx.translate(st.cx * width, st.cy * height);
      ctx.rotate(st.rotation);
      ctx.scale(st.flipX ? -1 : 1, st.flipY ? -1 : 1);
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = st.mode === 'COLOR' ? '#C84B24' : '#1F3B4D';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, st.size * 0.56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = st.mode === 'COLOR' ? '#1F3B4D' : '#C84B24';
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 2);
        ctx.beginPath();
        ctx.ellipse(0, -st.size * 0.32, st.size * 0.14, st.size * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();

    // Draw Stencil Overlay & Gizmo Handles
    const x = state.cx * width;
    const y = state.cy * height;
    const s = state.size;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(state.rotation);

    ctx.fillStyle = state.invert ? 'rgba(35, 28, 23, 0.25)' : 'rgba(251, 248, 241, 0.45)';
    ctx.fillRect(-s, -s, s * 2, s * 2);

    drawStencilGraphic(ctx, 0.65);

    // Gizmo Frame
    ctx.strokeStyle = '#1F3B4D';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-s, -s, s * 2, s * 2);

    // Rotate stem
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(0, -s - 28);
    ctx.stroke();

    // Corner handles
    const corners = [
      [-s, -s],
      [s, -s],
      [s, s],
      [-s, s],
    ];
    ctx.fillStyle = '#FBF8F1';
    for (const [cx0, cy0] of corners) {
      ctx.beginPath();
      ctx.arc(cx0, cy0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Rotate knob & Center knob
    ctx.fillStyle = '#C84B24';
    ctx.beginPath();
    ctx.arc(0, -s - 28, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1F3B4D';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', (e) => {
    const pt = getPos(e);
    const h = getHandles();
    if (Math.hypot(pt.x - h.rotate.x, pt.y - h.rotate.y) < 16) {
      dragMode = 'ROTATE';
    } else if (Math.hypot(pt.x - h.corner.x, pt.y - h.corner.y) < 16) {
      dragMode = 'SCALE';
    } else if (Math.hypot(pt.x - h.center.x, pt.y - h.center.y) < state.size) {
      dragMode = 'MOVE';
    }
    if (dragMode) {
      canvas.setPointerCapture(e.pointerId);
      dragStart = { pt, cx: state.cx, cy: state.cy };
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!dragMode) return;
    const pt = getPos(e);
    const x = state.cx * width;
    const y = state.cy * height;

    if (dragMode === 'MOVE') {
      state.cx = dragStart.cx + (pt.x - dragStart.pt.x) / width;
      state.cy = dragStart.cy + (pt.y - dragStart.pt.y) / height;
    } else if (dragMode === 'SCALE') {
      const dist = Math.hypot(pt.x - x, pt.y - y);
      state.size = Math.max(36, Math.min(160, dist / Math.SQRT2));
    } else if (dragMode === 'ROTATE') {
      let ang = Math.atan2(pt.y - y, pt.x - x) + Math.PI / 2;
      if (e.ctrlKey) {
        const step = (15 * Math.PI) / 180;
        ang = Math.round(ang / step) * step;
      }
      state.rotation = ang;
    }
    draw();
  });

  const endDrag = () => {
    dragMode = null;
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  modeBtn?.addEventListener('click', () => {
    state.mode = state.mode === 'MASK' ? 'COLOR' : 'MASK';
    modeBtn.textContent = `Mode: ${state.mode === 'MASK' ? 'Mask' : 'Color'}`;
    draw();
  });

  flipHBtn?.addEventListener('click', () => {
    state.flipX = !state.flipX;
    flipHBtn.classList.toggle('is-active', state.flipX);
    draw();
  });

  flipVBtn?.addEventListener('click', () => {
    state.flipY = !state.flipY;
    flipVBtn.classList.toggle('is-active', state.flipY);
    draw();
  });

  invertBtn?.addEventListener('click', () => {
    state.invert = !state.invert;
    invertBtn.classList.toggle('is-active', state.invert);
    draw();
  });

  stampBtn?.addEventListener('click', () => {
    state.stamped.push({ ...state });
    draw();
  });

  resetBtn?.addEventListener('click', () => {
    state.cx = 0.5;
    state.cy = 0.52;
    state.size = 86;
    state.rotation = -0.12;
    state.flipX = false;
    state.flipY = false;
    state.invert = false;
    state.stamped = [];
    flipHBtn?.classList.remove('is-active');
    flipVBtn?.classList.remove('is-active');
    invertBtn?.classList.remove('is-active');
    draw();
  });

  resize();
  window.addEventListener('resize', resize);
}
