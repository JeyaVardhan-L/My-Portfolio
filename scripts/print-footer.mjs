// Turns any picture into a footer printed in two inks: dots of cream on near
// black, with an upper edge that breaks up along the picture's own shapes. No
// green screen or cut-out is needed.
//
//   node scripts/print-footer.mjs <picture> [out.png] [brightness] [skip]
//
// brightness is 0 to 1; skip is the share of the picture's top to leave out,
// for one whose upper part is plain sky.
//
// The gallery footer is src/assets/art/print-footer.png. Words sit on it in
// light ink, so keep the brightness low enough to read them.
import sharp from 'sharp';

const [input, out = 'src/assets/art/print-footer.png', brightness = '0.24', skip = '0'] = process.argv.slice(2);
if (!input) throw new Error('usage: node scripts/print-footer.mjs <picture> [out.png] [brightness] [skip]');

const W = 960;
const H = 560;
/** the height over which the edge breaks up */
const EDGE = 150;
const INK = [20, 19, 15];
const PAPER = [233, 229, 218];

const { width, height } = await sharp(input).metadata();
const top = Math.round(height * Number(skip));
const { data } = await sharp(input)
  .extract({ left: 0, top, width, height: height - top })
  .resize(W, H, { fit: 'cover' })
  .flatten({ background: '#000' })
  .greyscale()
  .normalise()
  .raw()
  .toBuffer({ resolveWithObject: true });

// the same picture gives the same file every time
let seed = 7;
const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// a soft copy of the picture decides where the edge runs
const soft = await sharp(data, { raw: { width: W, height: H, channels: 1 } }).blur(5).raw().toBuffer();

const rgba = Buffer.alloc(W * H * 4);
const light = Float32Array.from(data, (v) => v * Number(brightness));
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const on = light[i] >= 128;
    const error = light[i] - (on ? 255 : 0);
    if (x + 1 < W) light[i + 1] += (error * 7) / 16;
    if (y + 1 < H) {
      if (x > 0) light[i + W - 1] += (error * 3) / 16;
      light[i + W] += (error * 5) / 16;
      if (x + 1 < W) light[i + W + 1] += error / 16;
    }
    // above the edge there is nothing. The dark shapes of the picture reach
    // higher than the pale ones, and along the edge the dots thin out
    const depth = y / EDGE + (0.5 - soft[i] / 255) * 1.1 - 0.1;
    const share = depth >= 1 ? 1 : Math.max(0, (depth - 0.3) / 0.7) ** 2;
    // nothing reaches the picture's own top, so there is never a straight line
    const solid = random() < share * Math.min(1, Math.max(0, (y - 12) / 90));
    const [r, g, b] = on ? PAPER : INK;
    rgba.set([r, g, b, solid ? 255 : 0], i * 4);
  }
}

await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .png({ palette: true, colours: 4, compressionLevel: 9, effort: 10 })
  .toFile(out);
console.log('wrote', out);
