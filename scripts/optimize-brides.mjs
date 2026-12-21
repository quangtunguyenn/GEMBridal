// Optimizes the customer photos in public/fbs/* (wedding albums) and the showroom poster
// into WebP under public/brides and public/images. White letterbox borders are trimmed.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "public/fbs");
const out = path.join(root, "public/brides");
fs.mkdirSync(out, { recursive: true });

const manifest = {};
for (const dir of fs.readdirSync(src).sort()) {
  const files = fs.readdirSync(path.join(src, dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
  manifest[dir] = [];
  let i = 0;
  for (const f of files) {
    const input = path.join(src, dir, f);
    // trim pure-white padding only (photo backdrops are slightly grey)
    const trimmed = await sharp(input).trim({ background: "#ffffff", threshold: 6 }).toBuffer({ resolveWithObject: true });
    const name = `${dir}-${String(i + 1).padStart(2, "0")}.webp`;
    const info = await sharp(trimmed.data).resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true }).webp({ quality: 74, effort: 6 }).toFile(path.join(out, name));
    manifest[dir].push({ src: `/brides/${name}`, w: info.width, h: info.height });
    i++;
  }
}
fs.writeFileSync(path.join(root, "src/data/brides.json"), JSON.stringify(manifest, null, 1));

await sharp(path.join(root, "public/tham-khao.jpg")).resize({ width: 900, withoutEnlargement: true }).webp({ quality: 76, effort: 6 }).toFile(path.join(root, "public/images/showroom.webp"));
console.log(Object.fromEntries(Object.entries(manifest).map(([k, v]) => [k, v.map((x) => `${x.w}x${x.h}`)])));
