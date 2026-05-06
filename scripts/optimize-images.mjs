import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const SRC = "public/images";
const OUT = "public/images/optimized";
const SIZES = [640, 1024, 1600, 2400];

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const inputPath = path.join(SRC, file);
  const name = path.parse(file).name;
  const original = await stat(inputPath);

  for (const width of SIZES) {
    const outFile = path.join(OUT, `${name}-${width}.webp`);
    if (existsSync(outFile)) continue;
    await sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(outFile);
  }

  const fullWebp = path.join(OUT, `${name}.webp`);
  if (!existsSync(fullWebp)) {
    await sharp(inputPath).webp({ quality: 85, effort: 6 }).toFile(fullWebp);
  }

  const newSize = (await stat(fullWebp)).size;
  const saving = (1 - newSize / original.size) * 100;
  console.log(
    `${file.padEnd(40)} ${(original.size / 1024).toFixed(0)}KB → ${(
      newSize / 1024
    ).toFixed(0)}KB  (-${saving.toFixed(0)}%)`
  );
}

console.log("\n✓ Done");
