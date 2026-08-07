const fs = require('fs');
const path = require('path');

const fileReplacements = [
  {
    file: 'src/pages/Catalog.jsx',
    replacements: [
      { from: '"catalog/kitchen.jpg"', to: '"https://images.unsplash.com/photo-1556910103-1c02745a872f?q=80&w=800&auto=format&fit=crop"' },
      { from: '"catalog/closet.jpg"', to: '"https://images.unsplash.com/photo-1595526114101-97b7193d25ce?q=80&w=800&auto=format&fit=crop"' },
      { from: '"catalog/hallway.jpg"', to: '"https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=800&auto=format&fit=crop"' },
      { from: '"catalog/wardrobe.jpg"', to: '"https://images.unsplash.com/photo-1558997519-83ea9252edf8?q=80&w=800&auto=format&fit=crop"' },
      { from: '"catalog/kids.jpg"', to: '"https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop"' },
      { from: '"catalog/living.jpg"', to: '"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop"' },
      { from: "style={{ backgroundImage: \"url('images/furniture-bg.jpg')\" }}", to: "style={{ backgroundImage: \"url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop')\" }}" }
    ]
  },
  {
    file: 'src/pages/Contacts.jsx',
    replacements: [
      { from: "style={{ backgroundImage: \"url('images/furniture-bg.jpg')\" }}", to: "style={{ backgroundImage: \"url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop')\" }}" }
    ]
  },
  {
    file: 'src/sections/Hero.jsx',
    replacements: [
      { from: 'src="images/furniture-bg.jpg"', to: 'src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1920&auto=format&fit=crop"' }
    ]
  },
  {
    file: 'src/sections/ShowcaseSection.jsx',
    replacements: [
      { from: 'src="images/project1.jpg"', to: 'src="https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?q=80&w=1200&auto=format&fit=crop"' },
      { from: 'src="images/project2.jpg"', to: 'src="https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=1200&auto=format&fit=crop"' },
      { from: 'src="images/project3.jpg"', to: 'src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=1200&auto=format&fit=crop"' }
    ]
  },
  {
    file: 'src/constants/index.js',
    replacements: [
      { from: '"images/project1.jpg"', to: '"https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?q=80&w=600&auto=format&fit=crop"' },
      { from: '"images/project2.jpg"', to: '"https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=600&auto=format&fit=crop"' },
      { from: '"images/project3.jpg"', to: '"https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=600&auto=format&fit=crop"' },
      { from: '"images/exp1.png"', to: '"https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop"' },
      { from: '"images/exp2.png"', to: '"https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=400&auto=format&fit=crop"' },
      { from: '"images/exp3.png"', to: '"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=400&auto=format&fit=crop"' },
      { from: '"images/client1.png"', to: '"https://i.pravatar.cc/150?img=11"' },
      { from: '"images/client2.png"', to: '"https://i.pravatar.cc/150?img=12"' },
      { from: '"images/client3.png"', to: '"https://i.pravatar.cc/150?img=13"' },
      { from: '"images/client4.png"', to: '"https://i.pravatar.cc/150?img=14"' },
      { from: '"images/client5.png"', to: '"https://i.pravatar.cc/150?img=15"' },
      { from: '"images/client6.png"', to: '"https://i.pravatar.cc/150?img=16"' },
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
