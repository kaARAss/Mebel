const fs = require('fs');
const path = require('path');

const downloads = {
  "public/images/project1.jpg": "https://picsum.photos/seed/proj1/1200/800",
  "public/images/project2.jpg": "https://picsum.photos/seed/proj2/1200/800",
  "public/catalog/kitchen.jpg": "https://picsum.photos/seed/kitchen/800/600",
  "public/catalog/closet.jpg": "https://picsum.photos/seed/closet/800/600",
  // Let's also download client avatars since they were removed
  "public/images/client1.png": "https://picsum.photos/seed/c1/200/200",
  "public/images/client2.png": "https://picsum.photos/seed/c2/200/200",
  "public/images/client3.png": "https://picsum.photos/seed/c3/200/200",
  "public/images/client4.png": "https://picsum.photos/seed/c4/200/200",
  "public/images/client5.png": "https://picsum.photos/seed/c5/200/200",
  "public/images/client6.png": "https://picsum.photos/seed/c6/200/200",
  // Let's get the exp images too
  "public/images/exp1.png": "https://picsum.photos/seed/exp1/400/400",
  "public/images/exp2.png": "https://picsum.photos/seed/exp2/400/400",
  "public/images/exp3.png": "https://picsum.photos/seed/exp3/400/400"
};

async function download(url, dest) {
  console.log(`Downloading ${dest}...`);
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
  for (const [dest, url] of Object.entries(downloads)) {
    await download(url, dest);
  }
}

run();
