/* SNM service pages: draw glowing wire bundles from both page edges into the emblem's ports */
(() => {
  const row = document.querySelector('.emblem-row');
  if (!row) return;
  const svg = row.querySelector('.wires');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function draw() {
    const rr = row.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${rr.width} ${rr.height}`);
    const pt = (el, edge) => {
      const r = el.getBoundingClientRect();
      return { x: (edge === 'left' ? r.left : r.right) - rr.left, y: r.top + r.height / 2 - rr.top };
    };
    const L = pt(row.querySelector('.port.left'), 'left');
    const R = pt(row.querySelector('.port.right'), 'right');
    const starts = [0.1, 0.5, 0.9];   // where bundles leave the page edges (fraction of row height)
    let base = '', pulses = '';

    [[L, 0], [R, rr.width]].forEach(([hub, edgeX], side) => {
      starts.forEach((f, i) => {
        for (let k = -2; k <= 2; k++) {
          const sy = f * rr.height + k * 4;
          const ey = hub.y + (i - 1) * 7 + k * 1.3;
          const dx = (hub.x - edgeX) * 0.55;
          const d = `M${edgeX},${sy.toFixed(1)} C${(edgeX + dx).toFixed(1)},${sy.toFixed(1)} ${(hub.x - dx).toFixed(1)},${ey.toFixed(1)} ${hub.x.toFixed(1)},${ey.toFixed(1)}`;
          base += `<path class="wire" d="${d}"/>`;
          if (!reduced && k === 0) {
            const dur = 3.6 + ((i + side) % 3) * 1.1;
            pulses += `<path class="pulse" pathLength="1000" d="${d}" style="animation-duration:${dur}s;animation-delay:-${(((i * 3 + side * 5) % 10) / 10 * dur).toFixed(2)}s"/>`;
          }
        }
      });
    });
    svg.innerHTML = base + pulses;
  }

  let raf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); });
  document.fonts && document.fonts.ready.then(draw);
  draw();
})();
