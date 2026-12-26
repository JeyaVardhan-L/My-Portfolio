// The figure on the opening screen: goggles, hoodie, a model rocket in the
// pocket, one hand holding the big O and the other waving. Drawn by hand in
// SVG. `figureArm` is the waving forearm, kept apart so it can move.

const PAPER = '#f8f8f6';
const INK = '#0b0b0b';

export const VIEW = { x: -12, y: -12, w: 444, h: 512 };
export const ELBOW = { x: 348, y: 318 };

const path = (d, attrs) => `<path d="${d}" ${attrs}/>`;
const many = (list, attrs) => list.map((d) => path(d, attrs)).join('');
const halo = `fill="${PAPER}" stroke="${PAPER}" stroke-width="17" stroke-linejoin="round"`;
const open = `fill="${PAPER}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"`;
const solid = `fill="${INK}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
const white = (d, width = 1.7, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${PAPER}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
const black = (d, width = 2.4) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

// ── body ──
const torso =
  'M140 178 L96 196 L82 228 L102 294 L128 352 L138 420 L140 500 L314 500 L308 420 L300 332 L304 258 L294 214 L262 188 L212 174 Z';
const holdArm = 'M108 190 L76 224 L58 280 L44 332 L68 356 L104 338 L120 270 L134 218 Z';
const holdCuff = 'M48 322 L86 310 L96 332 L58 346 Z';
const holdPalm = 'M58 258 L80 262 L92 290 L86 318 L58 322 Z';
const holdFingers = [0, 1, 2, 3].map((i) => {
  const y = 258 + i * 16;
  const x = 24 + Math.abs(i - 1.4) * 3;
  return `M66 ${y} L${x + 8} ${y - 1} L${x} ${y + 6} L${x + 7} ${y + 14} L66 ${y + 13} Z`;
});
const raiseArm = 'M262 188 L298 208 L342 262 L368 300 L354 332 L320 326 L290 284 L268 238 Z';

// ── head, drawn around its own centre ──
const HEAD = 'translate(150 110) rotate(-12)';
const face = 'M-43 -34 L-45 8 L-38 34 L-16 60 L4 65 L26 51 L40 24 L45 -6 L44 -36 Z';
const earLeft = 'M-43 -10 L-54 -16 L-59 -4 L-55 12 L-44 18 Z';
const earRight = 'M44 -12 L55 -17 L59 -3 L54 13 L43 18 Z';
const hair =
  'M-46 -4 L-52 -22 L-62 -30 L-55 -42 L-64 -58 L-51 -64 L-52 -84 L-36 -82 L-28 -100 L-13 -90 L2 -106 L14 -92 L32 -102 L36 -84 L54 -84 L50 -66 L65 -58 L56 -44 L62 -28 L51 -20 L46 -2 L41 -20 L38 -34 L-36 -34 L-41 -18 Z';
const neck = 'M-20 48 L-22 86 L2 104 L26 84 L20 44 Z';

// a few specks on the hoodie, the same every build
let seed = 7;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const specks = Array.from({ length: 34 }, () => [150 + random() * 140, 250 + random() * 236, 0.5 + random() * 0.9])
  .map(([x, y, r]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}"/>`)
  .join('');

export const figureBody = `
  ${many([torso, holdArm, holdCuff, holdPalm, ...holdFingers, raiseArm], halo)}
  <g transform="${HEAD}">${many([face, hair, earLeft, earRight], halo)}</g>

  <g transform="${HEAD}">${path(neck, open)}<path d="M-21 52 L-6 70 L8 72 L22 54 L24 70 L4 90 L-22 70 Z" fill="${INK}"/></g>
  ${path(torso, solid)}${path(holdArm, solid)}${path(raiseArm, solid)}
  ${white('M112 206 L90 232 L74 282 L62 326', 1.9)}${white('M84 302 L100 292 M78 320 L96 314', 1.5, 0.9)}
  ${white('M272 204 L296 250 L330 298', 1.9)}${white('M346 318 L330 302 M356 310 L338 290', 1.6, 0.9)}

  <path d="M142 176 L122 198 L142 226 L172 246 L204 224 L222 196 L210 172 L192 204 L172 222 L154 204 Z" fill="${INK}" stroke="${PAPER}" stroke-width="2" stroke-linejoin="round"/>
  ${white('M134 200 L150 222 L170 236 M212 196 L198 220 L180 234', 1.3, 0.75)}
  ${white('M158 236 L154 276 L157 292', 2.6)}${white('M190 236 L196 268 L193 284', 2.6)}
  <path d="M154 290 L159 290 L160 303 L154 303 Z M191 282 L196 282 L196 294 L190 294 Z" fill="${PAPER}"/>

  <g transform="translate(248 390) rotate(15)">
    <path d="M-11 -34 V14 H11 V-34 Z" ${open}/>
    <path d="M-11 -34 L-7 -50 L0 -61 L7 -50 L11 -34 Z" fill="${INK}" stroke="${PAPER}" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="0" cy="-18" r="5.5" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M-11 -4 H11" stroke="${INK}" stroke-width="3"/>
  </g>
  <path d="M164 402 L178 388 L262 388 L282 408 L290 456 L156 450 Z" fill="${INK}"/>
  ${white('M164 402 L178 388 L262 388 L282 408 M164 402 L156 448 M282 408 L290 454', 2)}
  ${white('M142 478 L312 478', 1.8)}${white('M116 262 L134 320 L140 372', 1.6, 0.9)}${white('M284 262 L270 296 L250 306', 1.5, 0.9)}
  <g fill="${PAPER}" opacity="0.8">${specks}</g>

  ${path(holdCuff, solid)}${white('M56 331 L62 343 M65 328 L71 340 M74 325 L80 337 M83 322 L89 334', 1.3, 0.9)}
  ${path(holdPalm, open)}
  ${many(holdFingers, open)}

  <g transform="${HEAD}">
    ${path(earLeft, open)}${path(earRight, open)}${black('M-54 -7 L-50 4 M54 -8 L50 4', 1.8)}
    ${path(face, open)}
    ${path(hair, solid)}
    ${white('M-44 -68 L-34 -76 M-22 -88 L-12 -80 M20 -90 L26 -82 M44 -72 L36 -76 M-54 -48 L-48 -52', 1.6, 0.9)}
    <path d="M-50 -58 L50 -58 L52 -44 L-52 -44 Z" fill="${INK}" stroke="${PAPER}" stroke-width="1.6"/>
    <g fill="${PAPER}" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round">
      <path d="M-40 -58 L-31 -67 L-12 -67 L-4 -58 L-4 -43 L-12 -34 L-31 -34 L-40 -43 Z"/>
      <path d="M4 -58 L12 -67 L31 -67 L40 -58 L40 -43 L31 -34 L12 -34 L4 -43 Z"/>
    </g>
    ${black('M-32 -44 L-20 -59 M-24 -43 L-16 -53 M13 -44 L25 -59 M21 -43 L29 -53', 2.2)}
    <path d="M-33 -20 L-12 -24 L-11 -19 L-32 -14 Z M12 -24 L33 -21 L33 -15 L12 -19 Z" fill="${INK}"/>
    <ellipse cx="-20" cy="-4" rx="3.6" ry="5" fill="${INK}"/><ellipse cx="21" cy="-4" rx="3.6" ry="5" fill="${INK}"/>
    ${black('M1 -6 L-6 13 L3 16', 2.4)}
    <path d="M-17 28 L-2 31 L22 25 L15 40 L2 45 L-9 40 Z" fill="${INK}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M-13 30 L-2 32.6 L18 28 L15 33 L-1 37 L-11 34 Z" fill="${PAPER}"/>
    ${black('M-21 25 L-16 29 M24 21 L22 27', 2)}${black('M31 6 L37 0 M31 12 L38 5 M32 18 L37 13', 1.4)}${black('M-3 54 L5 54', 1.6)}
  </g>`;

// ── the waving forearm and hand ──
const fore = 'M322 320 L346 242 L366 176 L406 186 L394 262 L372 318 L348 334 Z';
const cuff = 'M362 182 L368 160 L412 171 L406 195 Z';
const palm = 'M372 170 L364 142 L370 114 L396 103 L417 111 L416 140 L409 172 Z';
const finger = (x, y, angle, width, length) => {
  const r = (angle * Math.PI) / 180;
  const at = (u, v) =>
    `${(x + u * Math.cos(r) - v * Math.sin(r)).toFixed(1)} ${(y + u * Math.sin(r) + v * Math.cos(r)).toFixed(1)}`;
  return `M${at(-width / 2, 4)} L${at(-width * 0.48, -length * 0.55)} L${at(-width * 0.4, -length * 0.93)} L${at(-width * 0.12, -length)} L${at(width * 0.3, -length * 0.97)} L${at(width * 0.43, -length * 0.6)} L${at(width / 2, 4)} Z`;
};
const fingers = [
  finger(376, 119, -20, 11, 37),
  finger(387, 110, -7, 11.5, 47),
  finger(399, 109, 7, 11.5, 48),
  finger(410, 116, 20, 11, 39),
];
const thumb = 'M374 158 L360 134 L346 122 L338 129 L348 146 L368 172 Z';
const hand = [...fingers, thumb, palm];

export const figureArm = `
  ${many([fore, cuff, ...hand], halo)}
  ${path(fore, solid)}
  ${white('M386 190 L378 250 L360 308', 1.8)}${white('M368 196 L360 236', 1.5, 0.8)}${white('M374 288 L362 282 M366 306 L352 298', 1.5, 0.8)}
  ${many(hand, `fill="${PAPER}" stroke="${INK}" stroke-width="6.4" stroke-linejoin="round"`)}
  ${many(hand, `fill="${PAPER}"`)}
  ${black('M380 138 L392 131 L401 135 M384 149 L396 143', 1.7)}${black('M373 131 L377 143', 1.7)}
  ${path(cuff, solid)}${white('M370 164 L368 178 M378 166 L376 180 M386 168 L384 182 M394 170 L392 184 M402 172 L400 186', 1.3, 0.9)}`;
