// Turns official logo files into flat, single-colour client logos.
// Usage: node scripts/make-client-logos.mjs [input folder] [output folder]
// Input: SVG, PNG, JPG or WebP, named as they should appear, for example bel.svg
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [input = "logo-originals", output = "public/logo/clients"] = process.argv.slice(2);
const INK = [62, 63, 69];
const MAX = { width: 720, height: 480 };
const MIN_SOURCE = 400;

const files = (await readdir(input)).filter((f) => /\.(svg|png|jpe?g|webp)$/i.test(f)).sort();
if (!files.length) throw new Error(`No logo files in ${input}`);
await mkdir(output, { recursive: true });

const rows = [];
for (const file of files) {
  const name = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const src = path.join(input, file);
  const isSvg = /\.svg$/i.test(file);
  let img = sharp(src);
  if (isSvg) {
    const { width = 100, height = 100 } = await sharp(src).metadata();
    img = sharp(src, { density: Math.min(2400, Math.max(72, (72 * 1600) / Math.max(width, height))) });
  }
  const { data, info } = await img.toColourspace("srgb").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  // Background: transparent, or the colour shared by the four corners.
  const px = (x, y) => [...data.subarray((y * w + x) * 4, (y * w + x) * 4 + 4)];
  const corners = [px(1, 1), px(w - 2, 1), px(1, h - 2), px(w - 2, h - 2)];
  const clear = corners.some((c) => c[3] < 20);
  const bg = clear ? [255, 255, 255] : [0, 1, 2].map((i) => corners.map((c) => c[i]).sort((a, b) => a - b)[1]);
  const uneven = !clear && corners.some((c) => Math.max(...[0, 1, 2].map((i) => Math.abs(c[i] - bg[i]))) > 24);

  const render = async (tones) => {
    const out = Buffer.alloc(w * h * 4);
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3] / 255;
      const c = [0, 1, 2].map((k) => data[i + k] * a + bg[k] * (1 - a));
      const diff = Math.max(...c.map((v, k) => Math.abs(v - bg[k]))) / 255;
      let alpha = Math.min(1, Math.max(0, (diff - 0.06) / 0.34));
      if (tones) {
        const lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
        alpha *= lum > 0.42 ? 0.5 : 1;
      }
      out[i] = INK[0]; out[i + 1] = INK[1]; out[i + 2] = INK[2];
      out[i + 3] = Math.round(alpha * 255);
    }
    const flat = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
    const cut = await sharp(flat).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 }).toBuffer({ resolveWithObject: true });
    const png = await sharp(cut.data).resize({ ...MAX, fit: "inside", withoutEnlargement: true }).png({ palette: true, quality: 100, effort: 10 }).toBuffer({ resolveWithObject: true });
    return { png, cut: cut.info };
  };

  const flat = await render(false);
  const toned = await render(true);
  await writeFile(path.join(output, `${name}.png`), flat.png.data);
  const notes = [];
  if (!isSvg && Math.max(flat.cut.width, flat.cut.height) < MIN_SOURCE) notes.push("LOW RESOLUTION: find a bigger file");
  if (uneven) notes.push("BACKGROUND NOT PLAIN: find a clean file");
  rows.push({ name, src: path.resolve(src), flat: flat.png, toned: toned.png, notes });
  console.log(`{ name: "", file: "${name}", w: ${flat.png.info.width}, h: ${flat.png.info.height} },${notes.length ? `  // ${notes.join("; ")}` : ""}`);
}

const uri = (b) => `data:image/png;base64,${b.data.toString("base64")}`;
await writeFile("logo-review.html", `<!doctype html><meta charset="utf-8"><title>Client logo review</title>
<style>body{font:16px system-ui;margin:32px;color:#20232c}table{border-collapse:collapse}td,th{border:1px solid #d8dbe0;padding:20px;text-align:center}.o img{max-width:260px;max-height:130px}.s img{max-width:104px;max-height:52px}.l img{max-width:360px;max-height:180px}em{color:#ad161c;font-style:normal}</style>
<table><tr><th>File</th><th>Original</th><th>Flat, on the site</th><th>Flat, large</th><th>Two tones, large</th></tr>${rows.map((r) => `<tr><td>${r.name}<br><em>${r.notes.join("<br>")}</em></td><td class="o"><img src="file://${encodeURI(r.src)}"></td><td class="s"><img src="${uri(r.flat)}"></td><td class="l"><img src="${uri(r.flat)}"></td><td class="l"><img src="${uri(r.toned)}"></td></tr>`).join("")}</table>`);
await mkdir("logo-two-tone", { recursive: true });
for (const r of rows) await writeFile(path.join("logo-two-tone", `${r.name}.png`), r.toned.data);
console.log("\nOpen logo-review.html and check every logo by eye.");
