// Renders public/og.png (1200×630), the preview card LinkedIn and others show for a shared link.
// Run: npm run og
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
const font = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

const nodes = Array.from({ length: 38 }, (_, i) => {
  const x = 640 + ((i * 137) % 560);
  const y = 40 + ((i * 89) % 560);
  return { x, y };
});
const links = [];
for (let i = 0; i < nodes.length; i++)
  for (let j = i + 1; j < nodes.length; j++) {
    const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
    if (d < 130) links.push(`<line x1="${nodes[i].x}" y1="${nodes[i].y}" x2="${nodes[j].x}" y2="${nodes[j].y}" stroke="#c8f542" stroke-opacity="${(0.35 * (1 - d / 130)).toFixed(2)}" />`);
  }

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b0c0b"/><stop offset="1" stop-color="#121512"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.6">
      <stop offset="0" stop-color="#c8f542" stop-opacity="0.18"/><stop offset="1" stop-color="#c8f542" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="txt" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#c8f542"/><stop offset="1" stop-color="#c8f542"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  ${links.join('')}
  ${nodes.map((n) => `<circle cx="${n.x}" cy="${n.y}" r="2.6" fill="#c8f542" fill-opacity="0.6"/>`).join('')}
  <rect x="80" y="84" width="64" height="64" rx="0" fill="#c8f542"/>
  <text x="112" y="126" font-family="${font}" font-size="26" font-weight="700" fill="#0b0c0b" text-anchor="middle">AR</text>
  <text x="80" y="268" font-family="${font}" font-size="92" font-weight="800" fill="#ffffff" letter-spacing="-3">Asjad</text>
  <text x="80" y="366" font-family="${font}" font-size="92" font-weight="800" fill="url(#txt)" letter-spacing="-3">Raza</text>
  <text x="82" y="430" font-family="${font}" font-size="32" font-weight="600" fill="#e9effa">Full Stack AI Engineer · LLM, Vision &amp; Agentic Systems</text>
  <g font-family="${font}" font-size="22" font-weight="600" fill="#a8b8d2">
    <rect x="80" y="486" width="190" height="48" rx="24" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.18"/>
    <text x="175" y="517" text-anchor="middle">98% fraud check</text>
    <rect x="284" y="486" width="210" height="48" rx="24" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.18"/>
    <text x="389" y="517" text-anchor="middle">Agent pipelines</text>
    <rect x="508" y="486" width="300" height="48" rx="24" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.18"/>
    <text x="658" y="517" text-anchor="middle">Claude Certified Architect</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log('wrote', out);
