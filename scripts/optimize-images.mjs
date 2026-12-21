// Converts the raw client photos in ../photos into optimized WebP files used by the site.
// Output names are stable: gem-00.webp ... (index in alphabetical order of source files).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(root, "../../photos");
const out = path.resolve(root, "../public/images");
const brand = path.resolve(root, "../public/brand");
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(brand, { recursive: true });

const files = fs.readdirSync(src).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
let i = 0;
const blur = {};
for (const f of files) {
  const name = `gem-${String(i).padStart(2, "0")}`;
  const img = sharp(path.join(src, f)).rotate().resize({ width: 1000, withoutEnlargement: true });
  await img.clone().webp({ quality: 72, effort: 6, smartSubsample: true }).toFile(path.join(out, `${name}.webp`));
  const b = await sharp(path.join(src, f)).resize({ width: 24 }).blur(1).jpeg({ quality: 40 }).toBuffer();
  blur[name] = `data:image/jpeg;base64,${b.toString("base64")}`;
  i++;
}
fs.mkdirSync(path.resolve(root, "../src/data"), { recursive: true });
fs.writeFileSync(path.resolve(root, "../src/data/blur.json"), JSON.stringify(blur));
console.log(`optimized ${i} photos`);

// brand marks
const logo = path.resolve(root, "../../logo.png");
await sharp(logo).trim().resize({ height: 192, withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(path.join(brand, "gem-mark.webp"));
console.log("brand done");
