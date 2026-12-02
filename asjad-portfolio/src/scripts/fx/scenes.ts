// The three project scenes. Each exposes update(progress 0..1) so it can be driven by scroll,
// rewound, or (reduced motion) left at its finished state.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode) => Array.from(root.querySelectorAll<T>(sel));

/* ---------------- fraud check ---------------- */
export function fraudScene(root: HTMLElement) {
  const receipt = root.querySelector<HTMLElement>('[data-fs-receipt]')!;
  const scan = root.querySelector<HTMLElement>('[data-fs-scan]')!;
  const stamp = root.querySelector<HTMLElement>('[data-fs-stamp]')!;
  const claim = root.querySelector<HTMLElement>('[data-fs-claim]')!;
  const rows = $$('[data-fs-row]', root);
  const json = $$('[data-fs-json] span', root);
  const compare = root.querySelector<HTMLElement>('[data-fs-compare]')!;
  const verdict = root.querySelector<HTMLElement>('[data-fs-verdict]')!;
  const stages = $$('[data-fs-stage]', root);
  const claimText = claim.textContent ?? '';
  const stageAt = [0.1, 0.5, 0.7, 0.8];

  return (p: number) => {
    claim.textContent = claimText.slice(0, Math.round(seg(p, 0, 0.1) * claimText.length)) || ' ';
    const s = seg(p, 0.12, 0.5);
    const H = receipt.clientHeight;
    const y = s * (H + 20) - 56;
    scan.style.opacity = p > 0.11 && p < 0.52 ? '1' : '0';
    scan.style.transform = `translateY(${y}px)`;
    const edge = y + 56;
    rows.forEach((r) => r.classList.toggle('hit', p > 0.11 && edge > r.offsetTop + r.offsetHeight / 2));
    const j = seg(p, 0.5, 0.68);
    json.forEach((l, i) => { l.style.opacity = j * json.length > i ? '1' : '0.07'; });
    const c = seg(p, 0.7, 0.76);
    compare.style.opacity = String(0.08 + c * 0.92);
    compare.style.transform = `translateY(${(1 - c) * 10}px)`;
    const v = seg(p, 0.8, 0.86);
    verdict.style.opacity = String(v);
    verdict.style.transform = `translateY(${(1 - v) * 10}px)`;
    stamp.style.opacity = String(v);
    stamp.style.transform = `rotate(-12deg) scale(${2.4 - 1.4 * v})`;
    stages.forEach((st, i) => st.classList.toggle('on', p > stageAt[i]));
  };
}

/* ---------------- agent pipeline ---------------- */
export function pipelineScene(root: HTMLElement) {
  const nodes = $$('[data-ps-node]', root);
  const logs = $$('[data-ps-log]', root);
  const bg = root.querySelector<SVGPathElement>('[data-ps-bg]')!;
  const path = root.querySelector<SVGPathElement>('[data-ps-path]')!;
  const packet = root.querySelector<SVGRectElement>('[data-ps-packet]')!;
  let pts: { x: number; y: number }[] = [];
  let cum: number[] = [];
  let nodeLen: number[] = [];
  let total = 1;
  let lastP = 0;

  const build = () => {
    const centers = nodes.map((n) => ({ x: n.offsetLeft + n.offsetWidth / 2, y: n.offsetTop + n.offsetHeight / 2 }));
    pts = [centers[0]];
    nodeLen = [0];
    for (let i = 1; i < centers.length; i++) {
      const a = centers[i - 1], b = centers[i];
      if (Math.abs(a.y - b.y) > 2 && Math.abs(a.x - b.x) > 2) {
        const ym = (a.y + b.y) / 2;
        pts.push({ x: a.x, y: ym }, { x: b.x, y: ym });
      }
      pts.push(b);
      nodeLen.push(-1);
    }
    cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    total = cum[cum.length - 1] || 1;
    // length at each node centre
    let k = 1;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i] === centers[k]) { nodeLen[k] = cum[i]; k++; }
    }
    const d = 'M ' + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ');
    bg.setAttribute('d', d);
    path.setAttribute('d', d);
    path.style.strokeDasharray = `${total}`;
    update(lastP);
  };

  const pointAt = (L: number) => {
    for (let i = 1; i < pts.length; i++) {
      if (L <= cum[i]) {
        const f = (L - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
        return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * f, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * f };
      }
    }
    return pts[pts.length - 1];
  };

  const update = (p: number) => {
    lastP = p;
    const L = seg(p, 0.04, 0.9) * total;
    path.style.strokeDashoffset = `${total - L}`;
    const pt = pointAt(L);
    packet.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${45 + p * 360})`);
    packet.style.opacity = p > 0.01 && p < 0.97 ? '1' : '0';
    nodes.forEach((n, i) => n.classList.toggle('on', p > 0.02 && L >= nodeLen[i] - 1));
    logs.forEach((l, i) => l.classList.toggle('on', p > 0.02 && L >= (nodeLen[Math.min(i, nodeLen.length - 1)] ?? total) - 1));
  };

  build();
  ScrollTrigger.addEventListener('refreshInit', build);
  window.addEventListener('resize', build);
  return update;
}

/* ---------------- Mihwar horizontal gallery ---------------- */
export function hScroll(root: HTMLElement, topOffset: number, refreshPriority = 0) {
  const vp = root.querySelector<HTMLElement>('[data-hs-viewport]')!;
  const track = root.querySelector<HTMLElement>('[data-hs-track]')!;
  const bar = root.querySelector<HTMLElement>('[data-hs-bar]');
  const panels = $$('[data-hs-panel]', root);
  const section = (root.closest('section') as HTMLElement) ?? root;
  const dist = () => Math.max(0, track.scrollWidth - vp.clientWidth);

  const tween = gsap.to(track, {
    x: () => -dist(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: () => (section.offsetHeight < window.innerHeight - topOffset ? `center center+=${topOffset / 2}` : `top top+=${topOffset}`),
      end: () => `+=${dist()}`,
      pin: true,
      scrub: 0.6,
      refreshPriority,
      invalidateOnRefresh: true,
      onUpdate: (s) => { if (bar) bar.style.transform = `scaleX(${s.progress})`; },
    },
  });
  panels.forEach((p) => {
    ScrollTrigger.create({ trigger: p, containerAnimation: tween, start: 'left 70%', end: 'right 30%', toggleClass: { targets: p, className: 'on' } });
    const fill = p.querySelector('.ms-meter i');
    if (fill) gsap.fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 95%', end: 'left 35%', scrub: true } });
    const idx = p.querySelector('.ms-idx');
    if (idx) gsap.fromTo(idx, { xPercent: 30 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
  });
}
