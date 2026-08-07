const fs = require('fs');
const path = require('path');

const imagesToFix = {
  "public/images/furniture-bg.jpg": "https://picsum.photos/seed/furniture/1920/1080",
  "public/images/project1.jpg": "https://picsum.photos/seed/proj1/1200/800",
  "public/images/project2.jpg": "https://picsum.photos/seed/proj2/1200/800",
  "public/images/project3.jpg": "https://picsum.photos/seed/proj3/1200/800",
  "public/catalog/kids.jpg": "https://picsum.photos/seed/kids/800/600",
  "public/catalog/closet.jpg": "https://picsum.photos/seed/closet/800/600",
  "public/catalog/hallway.jpg": "https://picsum.photos/seed/hallway/800/600",
  "public/catalog/wardrobe.jpg": "https://picsum.photos/seed/wardrobe/800/600",
  "public/catalog/kitchen.jpg": "https://picsum.photos/seed/kitchen/800/600",
  "public/catalog/living.jpg": "https://picsum.photos/seed/living/800/600",
  "public/images/client1.png": "https://picsum.photos/seed/c1/200/200",
  "public/images/client2.png": "https://picsum.photos/seed/c2/200/200",
  "public/images/client3.png": "https://picsum.photos/seed/c3/200/200",
  "public/images/client4.png": "https://picsum.photos/seed/c4/200/200",
  "public/images/client5.png": "https://picsum.photos/seed/c5/200/200",
  "public/images/client6.png": "https://picsum.photos/seed/c6/200/200"
};

async function download(url, dest) {
  console.log(`Downloading ${url} to ${dest}...`);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buffer);
    console.log(`Saved ${dest}`);
  } catch (err) {
    console.error(`Failed to download ${url}: ${err.message}`);
  }
}

async function run() {
  for (const [dest, url] of Object.entries(imagesToFix)) {
    await download(url, dest);
  }
}

run();
