// "Decode" text: characters cycle through glyphs and lock in left to right.
// Works on a single text node, so elements with child markup keep that markup.

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&$@*+=<>/';
const rand = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

function textNodeOf(el: Element): Text | null {
  for (let i = el.childNodes.length - 1; i >= 0; i--) {
    const n = el.childNodes[i];
    if (n.nodeType === Node.TEXT_NODE && n.nodeValue?.trim()) return n as Text;
  }
  return null;
}

const running = new WeakMap<Text, number>();

export function decode(el: Element, opts: { duration?: number; delay?: number; preScramble?: boolean } = {}) {
  const node = textNodeOf(el);
  if (!node) return;
  const { duration = 0.9, delay = 0, preScramble = false } = opts;
  const finalText = (node as Text & { __final?: string }).__final ?? node.nodeValue ?? '';
  (node as Text & { __final?: string }).__final = finalText;
  const len = finalText.length;
  const settle = Array.from({ length: len }, (_, i) => 0.15 + 0.85 * (i / Math.max(1, len - 1)) * (0.55 + Math.random() * 0.45));
  const scramble = (upTo: number) => {
    let out = '';
    for (let i = 0; i < len; i++) {
      const c = finalText[i];
      out += c === ' ' || c === '\n' || i < upTo ? c : rand();
    }
    return out;
  };
  if (preScramble) node.nodeValue = scramble(0);

  cancelAnimationFrame(running.get(node) ?? 0);
  const start = performance.now() + delay * 1000;
  let lastSwap = 0;
  const tick = (now: number) => {
    const p = (now - start) / (duration * 1000);
    if (p >= 1) { node.nodeValue = finalText; running.delete(node); return; }
    if (p >= 0 && now - lastSwap > 45) {
      lastSwap = now;
      let out = '';
      for (let i = 0; i < len; i++) {
        const c = finalText[i];
        out += c === ' ' || c === '\n' || p >= settle[i] ? c : rand();
      }
      node.nodeValue = out;
    }
    running.set(node, requestAnimationFrame(tick));
  };
  running.set(node, requestAnimationFrame(tick));
}
