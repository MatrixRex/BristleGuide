export function initSpecimenSwatches() {
  const canvases = document.querySelectorAll('[data-specimen]');
  if (!canvases.length) return;

  function drawSpecimen(canvas, kind) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 280;
    const h = rect.height || 110;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);

    const steps = 42;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = w * (0.12 + t * 0.76);
      const y = h * 0.5 + Math.sin(t * Math.PI * 1.8) * (h * 0.18);
      const taper = Math.sin(t * Math.PI);

      ctx.save();
      ctx.translate(x, y);

      if (kind === 'round') {
        const r = 16 * (0.35 + 0.65 * taper);
        const grad = ctx.createRadialGradient(0, 0, r * 0.25, 0, 0, r);
        grad.addColorStop(0, 'rgba(200, 75, 36, 0.9)');
        grad.addColorStop(1, 'rgba(200, 75, 36, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 'flat') {
        ctx.rotate(-0.45);
        ctx.fillStyle = 'rgba(31, 59, 77, 0.75)';
        ctx.fillRect(-14, -4 * (0.5 + 0.5 * taper), 28, 8 * (0.5 + 0.5 * taper));
      } else if (kind === 'polygon') {
        ctx.rotate(t * 2.2);
        const sides = 6;
        const rad = 14 * (0.4 + 0.6 * taper);
        ctx.fillStyle = 'rgba(201, 147, 59, 0.72)';
        ctx.beginPath();
        for (let s = 0; s < sides; s++) {
          const a = (s / sides) * Math.PI * 2;
          const px = Math.cos(a) * rad;
          const py = Math.sin(a) * rad;
          s === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (kind === 'rake') {
        ctx.rotate(Math.cos(t * Math.PI * 1.8) * 0.35);
        ctx.fillStyle = 'rgba(35, 28, 23, 0.65)';
        for (let s = -3; s <= 3; s++) {
          ctx.beginPath();
          ctx.arc(0, s * 3.5, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === 'sponge') {
        for (let p = 0; p < 12; p++) {
          const ang = (p * 2.399) + i;
          const dist = ((p * 7 + i * 3) % 14);
          ctx.fillStyle = 'rgba(92, 122, 103, 0.45)';
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === 'image') {
        ctx.rotate(t * 4.5);
        ctx.fillStyle = 'rgba(200, 75, 36, 0.65)';
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(4, -3);
        ctx.lineTo(11, 0);
        ctx.lineTo(4, 3);
        ctx.lineTo(0, 11);
        ctx.lineTo(-4, 3);
        ctx.lineTo(-11, 0);
        ctx.lineTo(-4, -3);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }
  }

  const renderAll = () => {
    canvases.forEach((c) => drawSpecimen(c, c.dataset.specimen));
  };

  renderAll();
  window.addEventListener('resize', renderAll);
}
