import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const imagesDir = path.resolve('./public/images');

async function optimizeImages() {
  if (!fs.existsSync(imagesDir)) {
    console.error('Images directory not found');
    process.exit(1);
  }

  const files = fs.readdirSync(imagesDir);
  const pngFiles = files.filter(file => file.endsWith('.png'));

  for (const file of pngFiles) {
    const inputPath = path.join(imagesDir, file);
    const outputPath = path.join(imagesDir, file.replace('.png', '.webp'));

    const image = sharp(inputPath);
    const metadata = await image.metadata();

    // If image is massive (e.g. over 1920px wide), resize it slightly
    let pipeline = image;
    if (metadata.width && metadata.width > 1920) {
      pipeline = pipeline.resize(1920, null, { withoutEnlargement: true });
    }

    await pipeline
      .webp({ quality: 80 })
      .toFile(outputPath);

    console.log(`Optimized ${file} -> ${path.basename(outputPath)}`);
    
    // Delete the original PNG to save space
    fs.unlinkSync(inputPath);
    console.log(`Deleted original: ${file}`);
  }
}

optimizeImages().catch(console.error);
