const fs = require('fs');

const fileReplacements = [
  {
    file: 'src/pages/Catalog.jsx',
    replacements: [
      { from: '"https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=800&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}catalog/kitchen.jpg`' },
      { from: '"https://images.unsplash.com/photo-1595526114101-97b7193d25ce?q=80&w=800&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}catalog/closet.jpg`' },
      { from: '"https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=800&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}catalog/hallway.jpg`' },
      { from: '"https://images.unsplash.com/photo-1558997519-83ea9252edf8?q=80&w=800&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}catalog/wardrobe.jpg`' },
      { from: '"https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}catalog/kids.jpg`' },
      { from: '"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}catalog/living.jpg`' },
      { from: "style={{ backgroundImage: \"url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop')\" }}", to: "style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/furniture-bg.jpg')` }}" }
    ]
  },
  {
    file: 'src/pages/Contacts.jsx',
    replacements: [
      { from: "style={{ backgroundImage: \"url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop')\" }}", to: "style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/furniture-bg.jpg')` }}" }
    ]
  },
  {
    file: 'src/sections/Hero.jsx',
    replacements: [
      { from: 'src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop"', to: 'src={`${import.meta.env.BASE_URL}images/furniture-bg.jpg`}' }
    ]
  },
  {
    file: 'src/sections/ShowcaseSection.jsx',
    replacements: [
      { from: 'src="https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?q=80&w=1200&auto=format&fit=crop"', to: 'src={`${import.meta.env.BASE_URL}images/project1.jpg`}' },
      { from: 'src="https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=1200&auto=format&fit=crop"', to: 'src={`${import.meta.env.BASE_URL}images/project2.jpg`}' },
      { from: 'src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=1200&auto=format&fit=crop"', to: 'src={`${import.meta.env.BASE_URL}images/project3.jpg`}' }
    ]
  },
  {
    file: 'src/constants/index.js',
    replacements: [
      { from: '"https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?q=80&w=600&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}images/project1.jpg`' },
      { from: '"https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=600&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}images/project2.jpg`' },
      { from: '"https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=600&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}images/project3.jpg`' },
      { from: '"https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}images/exp1.png`' },
      { from: '"https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=400&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}images/exp2.png`' },
      { from: '"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=400&auto=format&fit=crop"', to: '`${import.meta.env.BASE_URL}images/exp3.png`' },
      { from: '"https://i.pravatar.cc/150?img=11"', to: '`${import.meta.env.BASE_URL}images/client1.png`' },
      { from: '"https://i.pravatar.cc/150?img=12"', to: '`${import.meta.env.BASE_URL}images/client2.png`' },
      { from: '"https://i.pravatar.cc/150?img=13"', to: '`${import.meta.env.BASE_URL}images/client3.png`' },
      { from: '"https://i.pravatar.cc/150?img=14"', to: '`${import.meta.env.BASE_URL}images/client4.png`' },
      { from: '"https://i.pravatar.cc/150?img=15"', to: '`${import.meta.env.BASE_URL}images/client5.png`' },
      { from: '"https://i.pravatar.cc/150?img=16"', to: '`${import.meta.env.BASE_URL}images/client6.png`' },
      // Other strings in constants/index.js need to be replaced too, e.g. "images/ideas.svg" to `${import.meta.env.BASE_URL}images/ideas.svg`
      // We will do a generic replacement for standard images as well
    ]
  }
];

for (const { file, replacements } of fileReplacements) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    for (const { from, to } of replacements) {
      content = content.split(from).join(to);
    }
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}

// Now replace all other hardcoded strings in constants/index.js
let constContent = fs.readFileSync('src/constants/index.js', 'utf8');
constContent = constContent.replace(/"images\/([a-zA-Z0-9_.\-\/]+)"/g, '`${import.meta.env.BASE_URL}images/$1`');
fs.writeFileSync('src/constants/index.js', constContent, 'utf8');
console.log('Updated strings in constants');

// Also any lingering "images/..." in components
const fixComponentImages = (filePath) => {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // For standard img src="images/..."
    content = content.replace(/src="images\/([a-zA-Z0-9_.\-\/]+)"/g, 'src={`${import.meta.env.BASE_URL}images/$1`}');
    fs.writeFileSync(filePath, content, 'utf8');
  }
};

fixComponentImages('src/components/GlowCard.jsx');
fixComponentImages('src/components/Button.jsx');
fixComponentImages('src/sections/Contact.jsx');

console.log('Finished updating paths');
