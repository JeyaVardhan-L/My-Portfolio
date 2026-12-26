// Pictures for the blog. Drop a picture into src/assets/blog/ named after the
// post (<slug>.jpg, .png or .webp) and that post uses it. A short silent loop
// named <slug>.mp4 plays over it. desk.jpg is the blog home page's picture, and
// posts without one of their own show it too.
import { join } from 'node:path';
import type { ImageMetadata } from 'astro';
import sharp from 'sharp';

const files = import.meta.glob<ImageMetadata>('/src/assets/blog/*.{jpg,jpeg,png,webp}', {
  import: 'default',
  eager: true,
});

const clips = import.meta.glob<string>('/src/assets/blog/*.mp4', { query: '?url', import: 'default', eager: true });

const byName = new Map(
  Object.entries(files).map(([path, image]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), { path, image }]),
);

export function pictureOf(name: string) {
  const own = byName.get(name);
  const file = own ?? byName.get('desk');
  if (!file) throw new Error('src/assets/blog/desk.jpg is missing');
  return { ...file, own: Boolean(own), clip: clips[`/src/assets/blog/${name}.mp4`] };
}

type Lab = [number, number, number];

// sRGB to OKLab, where equal distances look equally different
const toLab = (r: number, g: number, b: number): Lab => {
  const f = (v: number) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  const [R, G, B] = [f(r), f(g), f(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const far = (a: Lab, b: Lab) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

const cache = new Map<string, Promise<string[]>>();

/** Four colours taken from the picture, light to dark. */
export function coloursOf(path: string): Promise<string[]> {
  let found = cache.get(path);
  if (!found) cache.set(path, (found = pick(path)));
  return found;
}

async function pick(path: string): Promise<string[]> {
  const data = await sharp(join(process.cwd(), path))
    .resize(72, 40, { fit: 'cover' })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer();

  // strong colours count for more, so white walls and shadows don't fill the set
  const all: { rgb: number[]; lab: Lab; w: number }[] = [];
  for (let i = 0; i < data.length; i += 3) {
    const rgb = [data[i], data[i + 1], data[i + 2]];
    const lab = toLab(rgb[0], rgb[1], rgb[2]);
    all.push({ rgb, lab, w: 4e-6 + lab[1] ** 2 + lab[2] ** 2 });
  }
  all.sort((a, b) => a.lab[0] - b.lab[0]);
  // near-black says nothing about a picture: leave it out when there is enough else
  const lit = all.filter((p) => p.lab[0] > 0.24);
  const pixels = lit.length > all.length * 0.2 ? lit : all;

  const weight = (list: typeof pixels) => list.reduce((n, p) => n + p.w, 0);
  const total = weight(pixels);
  const at = (share: number) => {
    let n = 0;
    return (pixels.find((p) => (n += p.w) >= share * total) ?? pixels[pixels.length - 1]).lab;
  };

  // k-means, started at even steps of lightness so the result never changes
  let centres = [0.08, 0.36, 0.66, 0.96].map(at);
  for (let round = 0; round < 16; round++) {
    const groups: (typeof pixels)[] = centres.map(() => []);
    for (const p of pixels) {
      let best = 0;
      for (let c = 1; c < centres.length; c++) if (far(p.lab, centres[c]) < far(p.lab, centres[best])) best = c;
      groups[best].push(p);
    }
    centres = groups.map((g, i) =>
      g.length ? ([0, 1, 2].map((k) => g.reduce((n, p) => n + p.w * p.lab[k], 0) / weight(g)) as Lab) : centres[i],
    );
  }

  // show the real pixel nearest to each centre, not a muddy average
  return centres
    .sort((a, b) => b[0] - a[0])
    .map((c) => pixels.reduce((a, p) => (far(p.lab, c) < far(a.lab, c) ? p : a)).rgb)
    .map((rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`);
}
