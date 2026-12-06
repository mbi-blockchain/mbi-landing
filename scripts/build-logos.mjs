// Builds one-colour logo marks for the partner directory from the files in public/logos/.
//
//   pnpm logos
//
// Drop a partner's real logo (PNG, WebP, AVIF or SVG) into public/logos/, run this, then register it in
// components/landing/data/logos.ts. Each mark is written to public/logos/mono/<name>.png as an alpha mask
// (black pixels, the logo's shape in the alpha channel) trimmed to its drawing, so the page can paint it in
// any ink with CSS mask-image. Sizes are recorded in components/landing/data/logo-marks.json.
//
// How a file becomes a mark:
//   transparent, light artwork (made for dark grounds)  -> its alpha channel as is
//   transparent, dark or coloured artwork               -> its alpha, with white details cut out (multi-tone marks keep detail)
//   opaque (a logo on its own white or coloured block)  -> darkness becomes the mask, so white lettering is cut out of the block
import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "public", "logos");
const OUT = path.join(SRC, "mono");
const MANIFEST = path.join(ROOT, "components", "landing", "data", "logo-marks.json");
const MAX_W = 560;
const MAX_H = 168;

// files that are a logo on an opaque block; everything else is read from its alpha channel
const OPAQUE = new Set(["mimoslogo.png", "mostilogo.png", "quantumchainlogo.webp", "unimy.svg"]);
// marks whose light highlights are shading, not detail: keep the plain silhouette
const SILHOUETTE = new Set(["zetrixlogo.png"]);
// the client's own marks are never turned into one-colour marks; the .avif duplicates the full .png wordmark
const SKIP = new Set(["mbi.webp", "mbi2.webp", "mbilogo.webp", "bayanilogo.avif"]);

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

async function build(file) {
  const input = path.join(SRC, file);
  const { data, info } = await sharp(input, { density: 288 })
    .resize(MAX_W * 2, MAX_H * 2, { fit: "inside", withoutEnlargement: false })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;
  const n = w * h;
  const lum = new Float32Array(n);
  const sat = new Float32Array(n);
  const alpha = new Float32Array(n);
  let solid = 0;
  let lumSum = 0;
  for (let i = 0; i < n; i++) {
    const r = data[i * 4] / 255;
    const g = data[i * 4 + 1] / 255;
    const b = data[i * 4 + 2] / 255;
    const a = data[i * 4 + 3] / 255;
    const mx = Math.max(r, g, b);
    const mn = Math.min(r, g, b);
    lum[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sat[i] = mx === 0 ? 0 : (mx - mn) / mx;
    alpha[i] = a;
    if (a > 0.5) {
      solid++;
      lumSum += lum[i];
    }
  }

  const opaque = OPAQUE.has(file) || solid / n > 0.985;
  const meanLum = solid ? lumSum / solid : 0;
  const mode = opaque ? "opaque" : meanLum > 0.72 || SILHOUETTE.has(file) ? "light" : "knockout";

  const out = Buffer.alloc(n * 4);
  let x0 = w;
  let y0 = h;
  let x1 = -1;
  let y1 = -1;
  for (let i = 0; i < n; i++) {
    let m;
    if (mode === "opaque") {
      // darkness is ink; white lettering and white margins fall away
      m = smooth(0.06, 0.32, 1 - lum[i] + sat[i] * 0.35);
    } else if (mode === "light") {
      m = alpha[i];
    } else {
      // near-white, unsaturated pixels inside the artwork are its paper-coloured details: cut them out
      const white = smooth(0.82, 0.95, lum[i]) * (1 - smooth(0.08, 0.22, sat[i]));
      m = alpha[i] * (1 - white);
    }
    const v = Math.round(m * 255);
    out[i * 4 + 3] = v;
    if (v > 24) {
      const x = i % w;
      const y = (i / w) | 0;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) throw new Error("nothing left after masking");

  const name = path.parse(file).name;
  const target = path.join(OUT, `${name}.png`);
  const cropped = await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize(MAX_W, MAX_H, { fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true, colours: 64 })
    .toFile(target);

  return { name, mode, width: cropped.width, height: cropped.height, src: `/logos/mono/${name}.png` };
}

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(png|webp|avif|svg|jpe?g)$/i.test(f) && !SKIP.has(f));
const manifest = {};
for (const file of files.sort()) {
  try {
    const mark = await build(file);
    manifest[mark.name] = { src: mark.src, width: mark.width, height: mark.height };
    console.log(`${file.padEnd(26)} ${mark.mode.padEnd(9)} ${mark.width}x${mark.height}`);
  } catch (err) {
    console.warn(`${file}: skipped (${err.message})`);
  }
}
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`\n${Object.keys(manifest).length} marks -> public/logos/mono, sizes -> components/landing/data/logo-marks.json`);
