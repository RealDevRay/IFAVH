import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const svgPath = path.resolve('./public/favicon.svg');
const sizes = [192, 512];

async function generateIcons() {
  if (!fs.existsSync(svgPath)) {
    console.error('favicon.svg not found in public folder');
    process.exit(1);
  }

  const svgBuffer = fs.readFileSync(svgPath);

  for (const size of sizes) {
    const outputPath = path.resolve(`./public/pwa-${size}x${size}.png`);
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`Generated ${outputPath}`);
  }
  
  // Also create apple touch icon
  const applePath = path.resolve('./public/apple-touch-icon.png');
  await sharp(svgBuffer)
    .resize(180, 180)
    .flatten({ background: { r: 255, g: 255, b: 255, alpha: 1 } }) // Apple icons need background
    .png()
    .toFile(applePath);
    console.log(`Generated ${applePath}`);
}

generateIcons().catch(console.error);
