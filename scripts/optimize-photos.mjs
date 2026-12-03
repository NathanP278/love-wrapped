import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve(process.cwd(), 'photos');
const OUT_DIR = path.resolve(process.cwd(), 'public', 'photos');
const MAX_DIMENSION = 1400;

async function optimizePhotos() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const entries = await fs.readdir(SRC_DIR, { withFileTypes: true });
  const files = entries.filter((e) => e.isFile()).map((e) => e.name);

  for (const name of files) {
    const srcPath = path.join(SRC_DIR, name);
    const outPath = path.join(OUT_DIR, name);
    const ext = path.extname(name).toLowerCase();
    const pipeline = sharp(srcPath).rotate().resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    });

    if (ext === '.png') {
      await pipeline.png({ compressionLevel: 8, quality: 88 }).toFile(outPath);
    } else {
      await pipeline.jpeg({ quality: 84, mozjpeg: true }).toFile(outPath);
    }

    const [srcStat, outStat] = await Promise.all([fs.stat(srcPath), fs.stat(outPath)]);
    console.log(
      `${name}: ${(srcStat.size / 1024).toFixed(1)} KB -> ${(outStat.size / 1024).toFixed(1)} KB`
    );
  }
}

optimizePhotos().catch((err) => {
  console.error(err);
  process.exit(1);
});
