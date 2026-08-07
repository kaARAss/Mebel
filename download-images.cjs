const fs = require('fs');
const path = require('path');

const downloads = {
  "public/images/furniture-bg.jpg": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop",
  "public/images/project1.jpg": "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?q=80&w=1200&auto=format&fit=crop",
  "public/images/project2.jpg": "https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=1200&auto=format&fit=crop",
  "public/images/project3.jpg": "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=1200&auto=format&fit=crop",
  "public/catalog/kitchen.jpg": "https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=800&auto=format&fit=crop",
  "public/catalog/closet.jpg": "https://images.unsplash.com/photo-1595526114101-97b7193d25ce?q=80&w=800&auto=format&fit=crop",
  "public/catalog/hallway.jpg": "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=800&auto=format&fit=crop",
  "public/catalog/wardrobe.jpg": "https://images.unsplash.com/photo-1558997519-83ea9252edf8?q=80&w=800&auto=format&fit=crop",
  "public/catalog/kids.jpg": "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop",
  "public/catalog/living.jpg": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop"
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
