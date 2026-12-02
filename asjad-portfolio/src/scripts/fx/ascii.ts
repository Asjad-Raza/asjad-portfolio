// Hero background: a field of monospace characters whose density follows a moving wave,
// with a ripple that follows the pointer (or a slow "ghost" pointer on touch screens).
// Drawn one row string at a time, so it costs ~50 fillText calls a frame, not thousands.

const RAMP = ' .·:-=+*#%@';

export function asciiField(canvas: HTMLCanvasElement, reduce: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, dpr = 1, cw = 8, ch = 16, cols = 0, rows = 0, size = 14;
  let t = 0, last = 0, raf = 0, running = false;
  const ptr = { x: -1e4, y: -1e4, active: false };
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue('--ink').trim() || '#edebe4';
  const signal = css.getPropertyValue('--signal').trim() || '#c8f542';

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = w < 640 ? 11 : 14;
    ctx.font = `${size}px 'JetBrains Mono Variable', ui-monospace, monospace`;
    ctx.textBaseline = 'top';
    cw = ctx.measureText('M').width;
    ch = size * 1.32;
    cols = Math.ceil(w / cw) + 1;
    rows = Math.ceil(h / ch) + 1;
  };

  const frame = (now: number) => {
    if (running) raf = requestAnimationFrame(frame);
    if (now - last < 42 && running) return; // ~24 fps is plenty for this
    last = now;
    t += 0.045;

    // touch screens get a slow wandering pointer so the field still feels alive
    const px = ptr.active ? ptr.x : w * (0.62 + 0.3 * Math.sin(t * 0.21));
    const py = ptr.active ? ptr.y : h * (0.4 + 0.25 * Math.cos(t * 0.17));

    ctx.clearRect(0, 0, w, h);
    ctx.font = `${size}px 'JetBrains Mono Variable', ui-monospace, monospace`;
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.17;
    const hot: [number, number, string, number][] = [];
    for (let r = 0; r < rows; r++) {
      let line = '';
      const y = r * ch;
      for (let c = 0; c < cols; c++) {
        const x = c * cw;
        let v = (Math.sin(c * 0.11 + t) + Math.sin(r * 0.19 - t * 0.8) + Math.sin((c + r) * 0.05 + t * 0.45) + 3) / 6;
        const d = Math.hypot(x - px, y - py);
        const ripple = Math.sin(d * 0.045 - t * 2.6) * Math.exp(-d / 260);
        v = Math.min(1, Math.max(0, v * 0.7 + ripple * 0.55));
        const chr = RAMP[Math.floor(v * (RAMP.length - 1))];
        if (d < 150 && chr !== ' ') { hot.push([x, y, chr, 1 - d / 150]); line += ' '; }
        else line += chr;
      }
      ctx.fillText(line, 0, y);
    }
    ctx.fillStyle = signal;
    for (const [x, y, chr, a] of hot) {
      ctx.globalAlpha = 0.15 + a * 0.85;
      ctx.fillText(chr, x, y);
    }
    ctx.globalAlpha = 1;
  };

  const play = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(frame); } };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  frame(performance.now());
  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.active = true;
    if (reduce) frame(performance.now());
  });
  host.addEventListener('pointerleave', () => { ptr.active = false; });
  window.addEventListener('resize', () => { resize(); frame(performance.now()); });
  new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));
  document.fonts?.ready.then(() => { resize(); frame(performance.now()); });
}
