const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
      const parsed = path.parse(fullPath);
      const outPath = path.join(parsed.dir, parsed.name + '.webp');
      try {
        execSync(`ffmpeg -y -i "${fullPath}" -c:v libwebp -lossless 0 "${outPath}"`, { stdio: 'ignore' });
        fs.unlinkSync(fullPath);
        console.log(`Converted ${file} to .webp`);
      } catch (err) {
        console.error(`Failed to convert ${file}`);
      }
    }
  }
}

processDir('src/assets/images');
if (fs.existsSync('src/assets/catalog')) {
  processDir('src/assets/catalog');
}
