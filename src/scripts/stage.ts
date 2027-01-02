// Shared stage for the drawings you can play with (src/components/figures/).
// It handles size, sharpness, light and dark and the pointer, and it
// only runs while the drawing is on screen and something is moving.

export interface Stage {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** pointer position in the drawing */
  x: number;
  y: number;
  inside: boolean;
  /** the reader asked for less motion */
  still: boolean;
  ink: { ink: string; muted: string; rule: string; line: string; bg: string; mono: string };
  /** write into the small line under the drawing */
  read(text: string): void;
}

export interface Drawing {
  resize?(s: Stage): void;
  /** draw one frame; return true to keep moving */
  draw(s: Stage, dt: number): boolean;
  move?(s: Stage): void;
  tap?(s: Stage): void;
  leave?(s: Stage): void;
  /** first time it is properly on screen */
  seen?(s: Stage): void;
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)');

export function stage(canvas: HTMLCanvasElement, build: (s: Stage) => Drawing) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const out = canvas.closest('figure')?.querySelector<HTMLElement>('[data-read]');

  const s: Stage = {
    ctx,
    w: 0,
    h: 0,
    x: 0,
    y: 0,
    inside: false,
    still: reduce.matches,
    ink: { ink: '', muted: '', rule: '', line: '', bg: '', mono: 'monospace' },
    read: (text) => {
      if (out && out.textContent !== text) out.textContent = text;
    },
  };

  const colours = () => {
    const c = getComputedStyle(canvas);
    const v = (n: string) => c.getPropertyValue(n).trim();
    s.ink = { ink: v('--ink'), muted: v('--muted'), rule: v('--rule'), line: v('--line'), bg: v('--bg'), mono: v('--mono') };
  };

  let drawing: Drawing | null = null;
  let raf = 0;
  let last = 0;
  let visible = false;
  let seen = false;

  const paint = (dt: number) => {
    ctx.clearRect(0, 0, s.w, s.h);
    return drawing!.draw(s, dt);
  };

  const frame = (now: number) => {
    raf = 0;
    if (!visible || !s.w) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (paint(dt)) raf = requestAnimationFrame(frame);
    else last = 0;
  };
  const wake = () => {
    if (!raf && visible) raf = requestAnimationFrame(frame);
  };

  const fit = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const d = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
    s.w = w;
    s.h = h;
    colours();
    drawing ??= build(s);
    drawing.resize?.(s);
    paint(0);
    wake();
  };

  // built only when it is nearly on screen: it costs a slow phone time at load
  const near = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      new ResizeObserver(fit).observe(canvas);
    },
    { rootMargin: '600px' },
  );
  near.observe(canvas);

  // the light / dark switch changes every colour
  new MutationObserver(() => {
    if (!s.w || !drawing) return;
    colours();
    drawing.resize?.(s);
    paint(0);
    wake();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      if (visible && !seen && drawing && e.intersectionRatio > 0.55) {
        seen = true;
        if (!s.still) drawing.seen?.(s);
      }
      wake();
    },
    { threshold: [0, 0.6] },
  ).observe(canvas);

  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    s.x = e.clientX - r.left;
    s.y = e.clientY - r.top;
    s.inside = true;
  };
  canvas.addEventListener('pointermove', (e) => {
    at(e);
    drawing?.move?.(s);
    wake();
  });
  canvas.addEventListener('pointerdown', (e) => {
    at(e);
    drawing?.move?.(s);
    wake();
  });
  canvas.addEventListener('click', (e) => {
    at(e as PointerEvent);
    drawing?.tap?.(s);
    wake();
  });
  const leave = () => {
    s.inside = false;
    drawing?.leave?.(s);
    wake();
  };
  canvas.addEventListener('pointerleave', leave);
  canvas.addEventListener('pointercancel', leave);
}

/** Start every drawing of one kind on the page. */
export const start = (name: string, build: (s: Stage) => Drawing) =>
  document.querySelectorAll<HTMLCanvasElement>(`canvas[data-fig="${name}"]`).forEach((c) => stage(c, build));
