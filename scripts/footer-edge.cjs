// The home page footer's top edge is cut along the waves of its own engraving.
// This writes the two masks (src/assets/art/footer-edge.png and -dark.png) from
// footer.jpg and the skyline below, which is traced by hand: a new picture needs
// a new line.
//   node scripts/footer-edge.cjs        writes the masks
//   node scripts/footer-edge.cjs look   draws the line over the picture, to check
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const art = path.join(__dirname, '..', 'src', 'assets', 'art');

// traced by hand over the engraving, in its own 2400 x 846 pixels
const LINE = [
  // small waves at the left, and one spurt of spray
  [0, 188], [22, 172], [48, 190], [80, 174], [102, 182], [120, 148], [136, 166], [158, 178], [196, 190], [236, 198], [272, 194],
  // the first great wave
  [305, 176], [345, 148], [390, 124], [432, 100], [468, 82], [480, 58], [500, 34], [530, 30], [560, 20], [600, 10], [660, 6],
  [712, 12], [752, 26], [772, 48], [808, 58], [850, 62], [900, 74], [950, 90], [1000, 94], [1038, 104], [1064, 128],
  [1092, 156], [1140, 188],
  // low water between: one shallow swell
  [1196, 208], [1256, 218], [1310, 214], [1340, 202],
  // the second
  [1358, 182], [1372, 140], [1394, 108], [1414, 82], [1452, 60], [1500, 40], [1552, 28], [1612, 22], [1668, 30], [1716, 46],
  [1756, 62], [1800, 76], [1836, 94], [1868, 108], [1890, 112],
  // the spray of the third
  [1904, 84], [1914, 50], [1934, 22], [1960, 10], [1992, 8], [2028, 16], [2056, 30], [2072, 56], [2096, 70], [2120, 96],
  [2140, 128], [2174, 138], [2206, 150], [2232, 138],
  // and the sea running off to the right
  [2264, 140], [2292, 122], [2330, 130], [2366, 116], [2400, 122],
];

// a smooth curve through the points (Catmull-Rom), one height per column
function heights(w) {
  const out = new Float64Array(w).fill(-1);
  const p = (i) => LINE[Math.max(0, Math.min(LINE.length - 1, i))];
  for (let i = 0; i < LINE.length - 1; i++) {
    const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    for (let s = 0; s <= 60; s++) {
      const t = s / 60;
      const at = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      const x = Math.round(at(0));
      if (x >= 0 && x < w) out[x] = at(1);
    }
  }
  for (let x = 0; x < w; x++) if (out[x] < 0) out[x] = out[x - 1] ?? LINE[0][1];
  return out;
}

const smooth = (a, b, v) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

(async () => {
  const picture = path.join(art, 'footer.jpg');
  const { data, info } = await sharp(picture).grayscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: n } = info;
  const line = heights(w);

  if (process.argv[2] === 'look') {
    const d = Array.from(line, (y, x) => `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="${d}" fill="none" stroke="#e33" stroke-width="3"/></svg>`;
    const whole = await sharp(picture).composite([{ input: Buffer.from(svg) }]).png().toBuffer();
    await sharp(whole).extract({ left: 0, top: 0, width: 2400, height: 420 }).png().toFile('footer-edge-look.png');
    return console.log('footer-edge-look.png, here');
  }

  // Below the line the sea shows, above it the page. The edge is cut stroke by
  // stroke: each is compared with the tone round it, so a line of the engraving
  // reaches out past its neighbours. On linen the dark lines do; on black, the
  // light ones. Half size is enough.
  const near = await sharp(picture).grayscale().blur(7).raw().toBuffer({ resolveWithObject: true });
  const mw = 1200;
  const mh = 423;
  for (const [name, side] of [['footer-edge.png', 1], ['footer-edge-dark.png', -1]]) {
    const out = Buffer.alloc(mw * mh * 2);
    for (let y = 0; y < mh; y++) {
      for (let x = 0; x < mw; x++) {
        let a = 0;
        for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
          const X = x * 2 + dx;
          const Y = y * 2 + dy;
          const stroke = (near.data[(Y * w + X) * near.info.channels] - data[(Y * w + X) * n]) / 255;
          // on black, blank white foam would sit there as a grey cap: thin it out
          const blank = side < 0 ? smooth(0.82, 0.98, near.data[(Y * w + X) * near.info.channels] / 255) * (1 - smooth(20, 110, Y - line[X])) : 0;
          a += smooth(-5, 13, Y - line[X] + side * 70 * stroke) * (1 - 0.6 * blank);
        }
        out[(y * mw + x) * 2] = 255;
        out[(y * mw + x) * 2 + 1] = Math.round((a / 4) * 255);
      }
    }
    const file = path.join(art, name);
    await sharp(out, { raw: { width: mw, height: mh, channels: 2 } }).png({ compressionLevel: 9 }).toFile(file);
    console.log(name, Math.round(fs.statSync(file).size / 1024) + ' KB');
  }
})();
