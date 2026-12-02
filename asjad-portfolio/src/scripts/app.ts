import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { asciiField } from './fx/ascii';
import { decode } from './fx/decode';
import { fraudScene, pipelineScene, hScroll } from './fx/scenes';

gsap.registerPlugin(ScrollTrigger);
declare global { interface Window { __motionReady?: boolean } }

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;
const TOP = 56;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const safe = (name: string, fn: () => void) => { try { fn(); } catch (e) { console.warn(`[fx:${name}]`, e); } };

/* =====================================================================
   Always on (with or without motion)
   ===================================================================== */

// clocks — Hyderabad, plus where the visitor might be hiring from (Auckland, Sydney, Berlin)
safe('clocks', () => {
  const fmt = new Map<string, Intl.DateTimeFormat>();
  const tick = () => $$('[data-clock]').forEach((el) => {
    const tz = el.dataset.clock!;
    if (!fmt.has(tz)) fmt.set(tz, new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }));
    el.textContent = fmt.get(tz)!.format(new Date());
  });
  tick();
  setInterval(tick, 15000);
  // the top bar has room for one extra clock, so it rotates through the hiring regions
  const zones = [['AKL', 'Pacific/Auckland'], ['SYD', 'Australia/Sydney'], ['BER', 'Europe/Berlin']];
  $$('[data-clock-cycle]').forEach((el) => {
    const label = el.querySelector<HTMLElement>('[data-clock-label]');
    const value = el.querySelector<HTMLElement>('[data-clock]');
    if (!label || !value) return;
    let i = 0;
    setInterval(() => {
      i = (i + 1) % zones.length;
      label.textContent = zones[i][0];
      value.dataset.clock = zones[i][1];
      tick();
      if (!reduce) decode(label, { duration: 0.4 });
    }, 4000);
  });
});

// menu
safe('menu', () => {
  const menu = $('[data-menu]');
  const open = $<HTMLButtonElement>('[data-menu-open]');
  const close = $<HTMLButtonElement>('[data-menu-close]');
  const set = (on: boolean) => {
    if (!menu || !open) return;
    menu.hidden = !on;
    open.setAttribute('aria-expanded', String(on));
    document.body.style.overflow = on ? 'hidden' : '';
    (on ? close : open)?.focus();
  };
  open?.addEventListener('click', () => set(true));
  close?.addEventListener('click', () => set(false));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) set(false); });
});

// copy email
safe('copy', () => $$<HTMLButtonElement>('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const label = b.querySelector('[data-copy-label]');
  const before = label?.textContent ?? '';
  try { await navigator.clipboard.writeText(b.dataset.copy ?? ''); if (label) label.textContent = 'Copied ✓'; }
  catch { if (label) label.textContent = b.dataset.copy ?? ''; }
  setTimeout(() => { if (label) label.textContent = before; }, 2200);
})));

// hero character field (draws a static frame under reduced motion)
safe('ascii', () => $$<HTMLCanvasElement>('[data-ascii]').forEach((c) => asciiField(c, reduce)));

/* =====================================================================
   Reduced motion: finished states, native swipe for the gallery, done.
   ===================================================================== */
if (reduce) {
  $$('[data-fraud]').forEach((el) => fraudScene(el)(1));
  $$('[data-pipe]').forEach((el) => pipelineScene(el)(1));
} else {
  run();
}

function run() {
  const booting = root.classList.contains('boot');
  const introDelay = booting ? 1.55 : 0.15;

  /* ---------- smooth scroll ---------- */
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ---------- boot ---------- */
  safe('boot', () => {
    if (!booting) return;
    lenis.stop();
    const lines = $$('[data-boot-lines] p');
    gsap.timeline({ onComplete: () => { root.classList.remove('boot'); lenis.start(); try { sessionStorage.setItem('booted', '1'); } catch {} } })
      .from(lines, { opacity: 0, x: -12, duration: 0.25, stagger: 0.22, ease: 'power2.out' })
      .fromTo('[data-boot-bar]', { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: 'power2.inOut' }, 0)
      .to('[data-boot]', { clipPath: 'inset(0 0 100% 0)', duration: 0.55, ease: 'power3.inOut' }, '+=0.1');
  });

  /* ---------- page transitions ---------- */
  safe('wipe', () => {
    const wipe = $('[data-wipe]')!;
    if (root.classList.contains('wipe-in')) {
      try { sessionStorage.removeItem('wipe'); } catch {}
      gsap.fromTo(wipe, { scaleY: 1, transformOrigin: '50% 0%' }, { scaleY: 0, duration: 0.6, ease: 'power3.inOut', delay: 0.05, onComplete: () => root.classList.remove('wipe-in') });
    }
    document.addEventListener('click', (e) => {
      const a = (e.target as Element).closest('a');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (a.target || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      try { sessionStorage.setItem('wipe', '1'); } catch {}
      gsap.fromTo(wipe, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.45, ease: 'power3.inOut', onComplete: () => { location.href = url.href; } });
    });
    window.addEventListener('pageshow', (e) => { if ((e as PageTransitionEvent).persisted) gsap.set(wipe, { scaleY: 0 }); });
  });

  /* ---------- same-page anchors through Lenis ---------- */
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest('a');
    if (!a) return;
    const href = a.getAttribute('href') ?? '';
    const hash = href.startsWith('#') ? href : href.startsWith('/#') && location.pathname === '/' ? href.slice(1) : '';
    if (hash.length < 2) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target as HTMLElement, { offset: -TOP, duration: 1.4 });
    history.replaceState(null, '', hash);
  });

  /* ---------- hero ---------- */
  safe('hero', () => {
    $$('[data-decode="hero"]').forEach((el, i) => decode(el, { duration: 1.3, delay: introDelay + i * 0.18, preScramble: true }));
    if (!$('.hero')) return;
    gsap.fromTo('.hero-name .hn', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: introDelay });
    // name drifts apart as you scroll away
    gsap.to('.hero-name .hn-1', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-name .hn-2', { xPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-ascii', { opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });

  /* ---------- reveals ---------- */
  safe('reveal', () => {
    const from: Record<string, gsap.TweenVars> = { up: { y: 40 }, left: { x: -50 }, right: { x: 50 }, scale: { scale: 0.94 } };
    $$('[data-reveal]').forEach((el) => {
      const inHero = !!el.closest('.hero');
      gsap.fromTo(el, { opacity: 0, ...(from[el.dataset.reveal || 'up'] ?? from.up) }, {
        opacity: 1, x: 0, y: 0, scale: 1, duration: 1, ease: 'power3.out',
        delay: Number(el.dataset.delay || 0) + (inHero ? introDelay : 0),
        scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 88%', once: true },
      });
    });
    $$('[data-stagger]').forEach((g) => {
      const inHero = !!g.closest('.hero');
      gsap.fromTo(g.children, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: inHero ? introDelay + 0.8 : 0,
        scrollTrigger: inHero ? undefined : { trigger: g, start: 'top 86%', once: true },
      });
    });
  });

  /* ---------- decode on enter ---------- */
  safe('decode', () => {
    $$('[data-decode]:not([data-decode="hero"])').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => decode(el, { duration: 0.9, preScramble: true }) });
    });
    if (fine) $$('[data-scramble-hover]').forEach((el) => el.addEventListener('mouseenter', () => decode(el, { duration: 0.4 })));
  });

  /* ---------- section rules draw ---------- */
  safe('rules', () => $$('[data-rule-line]').forEach((l) => gsap.fromTo(l, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: l, start: 'top 90%', once: true } })));

  /* ---------- counters + meters ---------- */
  safe('counters', () => {
    $$('[data-count]').forEach((el) => {
      const end = Number(el.dataset.count);
      const dec = Number(el.dataset.decimals || 0);
      const inHero = !!el.closest('.hero');
      const o = { v: 0 };
      el.textContent = (0).toFixed(dec);
      gsap.to(o, {
        v: end, duration: 2, ease: 'power3.out', delay: inHero ? introDelay + 0.9 : 0,
        scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => { el.textContent = o.v.toFixed(dec); },
      });
    });
    $$('[data-meter]').forEach((m) => {
      const on = $$('i.on', m);
      on.forEach((s) => s.classList.remove('on'));
      gsap.delayedCall((m.closest('.hero') ? introDelay + 1 : 0.3), () => on.forEach((s, i) => setTimeout(() => s.classList.add('on'), i * 45)));
    });
  });

  /* ---------- scenes (pinned, scroll-driven) ---------- */
  safe('scenes', () => {
    // Pins must be (re)built together and in page order. Otherwise, after the layout switches between phone and
    // desktop (window resize, rotating a phone, dev-tools device mode), a later pin can be measured before an
    // earlier one's spacer exists and two scenes end up fixed on screen at the same time.
    const scenes = $$('[data-fraud], [data-pipe], [data-hscroll]'); // document order
    const updaters = new Map<HTMLElement, ((p: number) => void) | null>(
      scenes.map((el) => [el, el.matches('[data-fraud]') ? fraudScene(el) : el.matches('[data-pipe]') ? pipelineScene(el) : null]),
    );
    const lengths = (el: HTMLElement) => (el.matches('[data-fraud]') ? ['+=130%', '+=110%'] : ['+=150%', '+=130%']);

    const build = (desktop: boolean) => {
      scenes.forEach((el, i) => {
        const priority = 100 - i; // earlier on the page = measured first, before every unpinned trigger (priority 0)
        const update = updaters.get(el);
        if (!update) { hScroll(el, TOP, priority); return; }
        update(0);
        const [dLen, mLen] = lengths(el);
        const sceneWrap = el.closest<HTMLElement>('[data-exp-scene]') ?? el;
        const target = desktop ? el.closest<HTMLElement>('[data-exp-pin]') ?? sceneWrap : sceneWrap;
        ScrollTrigger.create({
          trigger: target, pin: true, refreshPriority: priority, invalidateOnRefresh: true,
          start: desktop
            ? `top top+=${TOP}`
            : () => (sceneWrap.offsetHeight > window.innerHeight - TOP - 40 ? `top top+=${TOP}` : `center center+=${TOP / 2}`),
          end: desktop ? dLen : mLen,
          onUpdate: (s) => update(s.progress),
        });
      });
      ScrollTrigger.sort();
    };
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1001px)', () => build(true));
    mm.add('(max-width: 1000px)', () => build(false));
  });

  /* ---------- outline → filled capability names ---------- */
  safe('fill', () => $$('[data-fill]').forEach((row) => {
    const f = $('[data-fill-text]', row);
    if (f) gsap.fromTo(f, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: row, start: 'top 85%', end: 'top 40%', scrub: 0.4 } });
  }));

  /* ---------- word-by-word README ---------- */
  safe('words', () => $$('[data-words-scrub]').forEach((p) => {
    p.innerHTML = (p.textContent ?? '').split(/(\s+)/).map((w) => (w.trim() ? `<span class="wd">${w}</span>` : w)).join('');
    gsap.fromTo($$('.wd', p), { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 55%', scrub: 0.4 } });
  }));

  /* ---------- contact headline ---------- */
  safe('contact', () => $$('[data-words]').forEach((h) => {
    gsap.fromTo($$('.wi', h), { yPercent: 110 }, { yPercent: 0, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 90%', end: 'top 45%', scrub: 0.5 } });
  }));

  /* ---------- changelog playhead ---------- */
  safe('changelog', () => $$('[data-changelog]').forEach((cl) => {
    const st = { trigger: cl, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 };
    gsap.fromTo($('[data-cl-fill]', cl), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: st });
    gsap.fromTo($('[data-cl-head]', cl), { top: '0%' }, { top: '100%', ease: 'none', scrollTrigger: { ...st } });
  }));

  /* ---------- terminal prints line by line ---------- */
  safe('terminal', () => $$('[data-term]').forEach((t) => {
    const lines = $$('[data-term-line]', t);
    gsap.fromTo(lines, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.45, ease: 'steps(24)', stagger: 0.22, scrollTrigger: { trigger: t, start: 'top 75%', once: true } });
  }));

  /* ---------- data tapes follow scroll velocity ---------- */
  safe('tickers', () => {
    let lastY = window.scrollY, vel = 0, dirSign = 1;
    gsap.ticker.add(() => {
      const y = window.scrollY;
      const dy = y - lastY; lastY = y;
      vel += (dy - vel) * 0.1;
      if (Math.abs(dy) > 0.5) dirSign = dy > 0 ? 1 : -1;
    });
    $$('[data-ticker]').forEach((tk) => {
      const track = $('[data-tk-track]', tk)!;
      const base = Number(tk.dataset.dir || 1);
      let x = 0;
      let visible = false;
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(tk);
      gsap.ticker.add((_, dt) => {
        if (!visible) return;
        const half = track.scrollWidth / 2;
        x -= (0.04 * dt + Math.abs(vel) * 0.35) * base * dirSign;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        track.style.transform = `translate3d(${x}px,0,0) skewX(${gsap.utils.clamp(-8, 8, -vel * 0.3)}deg)`;
      });
    });
  });

  /* ---------- HUD readouts ---------- */
  safe('hud', () => {
    const pct = $('[data-hud-pct]'), bar = $('[data-hud-bar]'), sec = $('[data-hud-sec]'), xy = $('[data-hud-xy]');
    const sections = $$('[data-section]');
    let current = '';
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (pct) pct.textContent = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
      if (bar) bar.style.transform = `scaleX(${p})`;
      let label = sections[0]?.dataset.section ?? '';
      for (const s of sections) if (s.getBoundingClientRect().top < window.innerHeight * 0.45) label = s.dataset.section ?? label;
      if (label !== current && sec) { current = label; sec.textContent = label.toUpperCase(); decode(sec, { duration: 0.45 }); }
    };
    lenis.on('scroll', update);
    window.addEventListener('scroll', update, { passive: true });
    update();
    if (fine && xy) window.addEventListener('pointermove', (e) => { xy.textContent = `X ${String(e.clientX).padStart(4, '0')} · Y ${String(e.clientY).padStart(4, '0')}`; });
  });

  /* ---------- crosshair ---------- */
  safe('crosshair', () => {
    if (!fine) return;
    const xh = $('[data-xhair]')!;
    const v = $('.xh-v', xh)!, hz = $('.xh-h', xh)!, box = $('.xh-box', xh)!;
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }, tgt = { ...pos };
    window.addEventListener('pointermove', (e) => {
      tgt.x = e.clientX; tgt.y = e.clientY; xh.classList.add('on');
      xh.classList.toggle('hot', !!(e.target as Element).closest('a, button, summary, [data-tilt]'));
    });
    document.addEventListener('pointerleave', () => xh.classList.remove('on'));
    gsap.ticker.add(() => {
      pos.x += (tgt.x - pos.x) * 0.22; pos.y += (tgt.y - pos.y) * 0.22;
      v.style.transform = `translateX(${pos.x}px)`;
      hz.style.transform = `translateY(${pos.y}px)`;
      box.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
    });
  });

  /* ---------- magnetic keys + tilting plates ---------- */
  safe('magnetic', () => {
    if (!fine) return;
    $$('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.22); yTo((e.clientY - r.top - r.height / 2) * 0.3); });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -10, ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  });

  /* ---------- settle ---------- */
  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', () => {
    refresh();
    if (location.hash) { const t = document.querySelector(location.hash); if (t) lenis.scrollTo(t as HTMLElement, { offset: -TOP, immediate: true }); }
  });
}

window.__motionReady = true;
