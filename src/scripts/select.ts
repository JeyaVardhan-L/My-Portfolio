// Selected letters break into little blocks for a moment, in a wave from the
// first to the last, between two handles. The idea is from zoubkoff.xyz, a site
// Jeya likes; drawn here our own way in the site's colours. With reduced motion,
// or in a browser without CSS highlights, the selection is only tinted.

interface Letter {
  node: Text;
  at: number;
  start: number;
}

const TIME = 360;
const MOST = 700;
// text that is there for screen readers only, or is not text to look at
const SKIP = '.bs-read, script, style, noscript, svg, input, textarea, [hidden]';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'highlights' in CSS) {
  const fine = matchMedia('(pointer: fine)').matches;
  const canvas = document.createElement('canvas');
  canvas.className = 'sel-ink';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d')!;
  const ids = new WeakMap<Text, number>();
  const letters = new Map<string, Letter>();
  let next = 0;
  let ends: [Letter, Letter] | null = null;
  let frame = 0;
  let queued = false;

  const around = ({ node, at }: Letter) => {
    const range = document.createRange();
    range.setStart(node, at);
    range.setEnd(node, at + 1);
    return range;
  };

  const paint = () => {
    cancelAnimationFrame(frame);
    if (!ends) {
      canvas.remove();
      CSS.highlights.delete('sel-hide');
      return;
    }
    if (!canvas.isConnected) document.body.append(canvas);
    const scale = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(innerWidth * scale) || canvas.height !== Math.round(innerHeight * scale)) {
      canvas.width = Math.round(innerWidth * scale);
      canvas.height = Math.round(innerHeight * scale);
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    const style = getComputedStyle(document.documentElement);
    const colours = ['--sel-a', '--sel-b', '--sel-c'].map((name) => style.getPropertyValue(name).trim());
    const now = performance.now();
    const hidden: Range[] = [];
    let moving = false;
    let n = 0;

    for (const letter of letters.values()) {
      n++;
      const t = (now - letter.start) / TIME;
      if (t >= 1) continue;
      moving = true;
      if (t < 0) continue;
      const range = around(letter);
      const box = range.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) continue;
      hidden.push(range);
      // a thin bar, then a block, then a dash that closes up into the letter
      const tall = box.height * 0.62;
      const wide = Math.max(2, box.width - 1);
      const [w, h] =
        t < 0.34 ? [Math.max(2, wide * 0.24), tall] : t < 0.7 ? [wide, tall * 0.6] : [(wide * (1 - t)) / 0.3, tall * 0.22];
      ctx.fillStyle = colours[(n + Math.floor(t * 3)) % colours.length];
      ctx.fillRect(box.left + (box.width - w) / 2, box.top + (box.height - h) / 2, w, h);
    }
    CSS.highlights.set('sel-hide', new Highlight(...hidden));

    // a phone draws its own handles
    if (fine) {
      ctx.fillStyle = colours[1];
      ends.forEach((letter, i) => {
        const box = around(letter).getBoundingClientRect();
        const x = i ? box.right : box.left;
        ctx.fillRect(x - 1, box.top, 2, box.height);
        ctx.beginPath();
        ctx.arc(x, i ? box.bottom + 3 : box.top - 3, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    if (moving) frame = requestAnimationFrame(paint);
  };

  /** which letters are selected now; the new ones join the wave */
  const read = () => {
    queued = false;
    const selection = getSelection();
    const found = new Set<string>();
    let first: Letter | undefined;
    let last: Letter | undefined;
    if (selection && selection.rangeCount && !selection.isCollapsed) {
      const picked = selection.getRangeAt(0);
      const top = picked.commonAncestorContainer;
      const walker = document.createTreeWalker(top, NodeFilter.SHOW_TEXT);
      let node = (top.nodeType === Node.TEXT_NODE ? top : walker.nextNode()) as Text | null;
      const now = performance.now();
      let fresh = 0;
      while (node && found.size < MOST) {
        if (picked.intersectsNode(node) && !node.parentElement?.closest(SKIP)) {
          if (!ids.has(node)) ids.set(node, next++);
          const from = node === picked.startContainer ? picked.startOffset : 0;
          const to = node === picked.endContainer ? picked.endOffset : node.length;
          for (let at = from; at < to && found.size < MOST; at++) {
            if (/\s/.test(node.data[at])) continue;
            const key = `${ids.get(node)}:${at}`;
            found.add(key);
            let letter = letters.get(key);
            if (!letter) {
              letter = { node, at, start: now + Math.min(fresh++ * 9, 450) };
              letters.set(key, letter);
            }
            first ??= letter;
            last = letter;
          }
        }
        node = top.nodeType === Node.TEXT_NODE ? null : (walker.nextNode() as Text | null);
      }
    }
    for (const key of letters.keys()) if (!found.has(key)) letters.delete(key);
    ends = first && last ? [first, last] : null;
    paint();
  };

  document.addEventListener('selectionchange', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(read);
  });
  const again = () => ends && paint();
  addEventListener('scroll', again, { passive: true });
  addEventListener('resize', again);
}
