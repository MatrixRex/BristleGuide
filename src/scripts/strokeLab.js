export function initStrokeLab() {
  const canvas = document.getElementById('stroke-lab-canvas');
  const streamlineInput = document.getElementById('lab-streamline');
  const taperInput = document.getElementById('lab-taper');
  const spacingInput = document.getElementById('lab-spacing');
  const streamlineVal = document.getElementById('lab-streamline-val');
  const taperVal = document.getElementById('lab-taper-val');
  const spacingVal = document.getElementById('lab-spacing-val');
  const emissionLabel = document.getElementById('lab-emission-label');
  const emissionBtns = document.querySelectorAll('[data-emission]');
  const clearBtn = document.getElementById('lab-clear');

  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  // Offscreen committed strokes layer so we can draw the live leash overlay cleanly
  const paintCanvas = document.createElement('canvas');
  const paintCtx = paintCanvas.getContext('2d');

  let emission = 'DISTANCE';
  let streamline = 0.35;
  let taper = 0.45;
  let spacing = 0.12;
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let isDrawing = false;
  let pointer = { x: 0, y: 0 };
  let brush = { x: 0, y: 0 };
  let lastStamp = { x: 0, y: 0 };
  let strokeDabs = [];
  let airbrushTimer = null;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    paintCanvas.width = Math.round(width * dpr);
    paintCanvas.height = Math.round(height * dpr);
    paintCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawSampleHint();
  }

  function drawSampleHint() {
    paintCtx.clearRect(0, 0, width, height);
    paintCtx.save();
    paintCtx.font = '500 12px "JetBrains Mono", monospace';
    paintCtx.fillStyle = 'rgba(138, 124, 112, 0.75)';
    paintCtx.fillText('Draw here to test StreamLine leash, Taper & Airbrush', 18, 28);
    paintCtx.restore();
    renderComposite();
  }

  function drawDab(targetCtx, x, y, radius, alpha = 0.85) {
    targetCtx.save();
    targetCtx.fillStyle = `rgba(200, 75, 36, ${alpha})`;
    targetCtx.beginPath();
    targetCtx.arc(x, y, Math.max(1.2, radius), 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.restore();
  }

  function renderComposite() {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(paintCanvas, 0, 0, width, height);

    if (isDrawing) {
      // Draw current live dabs
      for (let i = 0; i < strokeDabs.length; i++) {
        const d = strokeDabs[i];
        const startScale = taper > 0 ? Math.min(1, 0.25 + (i / Math.max(1, taper * 24)) * 0.75) : 1;
        drawDab(ctx, d.x, d.y, 13 * startScale, emission === 'AIRBRUSH' ? 0.32 : 0.85);
      }

      // Draw StreamLine leash circle & string
      if (streamline > 0.02) {
        const leashR = streamline * 44;
        ctx.save();
        ctx.strokeStyle = 'rgba(31, 59, 77, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, leashR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(brush.x, brush.y);
        ctx.stroke();

        ctx.fillStyle = '#1F3B4D';
        ctx.beginPath();
        ctx.arc(brush.x, brush.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  function commitStrokeWithTaper() {
    const n = strokeDabs.length;
    const taperCount = Math.round(taper * 18);
    for (let i = 0; i < n; i++) {
      let scale = 1;
      if (taper > 0 && taperCount > 0) {
        const fromStart = i / taperCount;
        const fromEnd = (n - 1 - i) / taperCount;
        const factor = Math.min(1, fromStart, fromEnd);
        scale = 0.2 + 0.8 * factor;
      }
      drawDab(
        paintCtx,
        strokeDabs[i].x,
        strokeDabs[i].y,
        13 * scale,
        emission === 'AIRBRUSH' ? 0.32 : 0.85
      );
    }
    strokeDabs = [];
    renderComposite();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function stepDistanceStamps(tx, ty) {
    const stepPx = Math.max(2.5, spacing * 26);
    const dx = tx - lastStamp.x;
    const dy = ty - lastStamp.y;
    const dist = Math.hypot(dx, dy);
    if (dist >= stepPx) {
      const steps = Math.floor(dist / stepPx);
      for (let i = 1; i <= steps; i++) {
        const f = (i * stepPx) / dist;
        const sx = lastStamp.x + dx * f;
        const sy = lastStamp.y + dy * f;
        strokeDabs.push({ x: sx, y: sy });
      }
      lastStamp = {
        x: lastStamp.x + (dx * steps * stepPx) / dist,
        y: lastStamp.y + (dy * steps * stepPx) / dist,
      };
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    isDrawing = true;
    pointer = getPos(e);
    brush = { ...pointer };
    lastStamp = { ...brush };
    strokeDabs = [{ x: brush.x, y: brush.y }];

    if (emission === 'AIRBRUSH') {
      airbrushTimer = setInterval(() => {
        if (!isDrawing) return;
        const jx = (Math.random() - 0.5) * 6;
        const jy = (Math.random() - 0.5) * 6;
        strokeDabs.push({ x: brush.x + jx, y: brush.y + jy });
        renderComposite();
      }, 45);
    }
    renderComposite();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing) return;
    pointer = getPos(e);
    const leashR = streamline * 44;
    const dx = pointer.x - brush.x;
    const dy = pointer.y - brush.y;
    const dist = Math.hypot(dx, dy);

    if (dist > leashR && dist > 0) {
      const pull = dist - leashR;
      brush.x += (dx / dist) * pull;
      brush.y += (dy / dist) * pull;
    }

    stepDistanceStamps(brush.x, brush.y);
    renderComposite();
  });

  const endStroke = () => {
    if (!isDrawing) return;
    isDrawing = false;
    if (airbrushTimer) {
      clearInterval(airbrushTimer);
      airbrushTimer = null;
    }
    // Catch-up to pointer on pen up
    if (streamline > 0.02) {
      stepDistanceStamps(pointer.x, pointer.y);
    }
    commitStrokeWithTaper();
  };

  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointercancel', endStroke);

  streamlineInput?.addEventListener('input', () => {
    streamline = Number(streamlineInput.value) / 100;
    streamlineVal.textContent = `${streamlineInput.value}%`;
  });

  taperInput?.addEventListener('input', () => {
    taper = Number(taperInput.value) / 100;
    taperVal.textContent = `${taperInput.value}%`;
  });

  spacingInput?.addEventListener('input', () => {
    spacing = Number(spacingInput.value) / 100;
    spacingVal.textContent = `${spacingInput.value}%`;
  });

  emissionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      emissionBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      emission = btn.dataset.emission || 'DISTANCE';
      emissionLabel.textContent = emission === 'AIRBRUSH' ? 'Airbrush' : 'Distance';
    });
  });

  clearBtn?.addEventListener('click', drawSampleHint);

  resize();
  window.addEventListener('resize', resize);
}
