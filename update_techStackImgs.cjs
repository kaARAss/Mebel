const fs = require('fs');
let content = fs.readFileSync('src/constants/index.js', 'utf8');

const replacement = `const techStackImgs = [
  { name: "Шпон Ореха", imgPath: "https://images.unsplash.com/photo-1546484396-fb3f6af5c366?auto=format&fit=crop&q=80&w=800" },
  { name: "Мрамор Calacatta", imgPath: "https://images.unsplash.com/photo-1620241608701-94ef138c7ec9?auto=format&fit=crop&q=80&w=800" },
  { name: "МДФ Эмаль", imgPath: "https://images.unsplash.com/photo-1560157976-1e6d42e617db?auto=format&fit=crop&q=80&w=800" },
  { name: "Закаленное стекло", imgPath: "https://images.unsplash.com/photo-1520101242337-12c8b98218cd?auto=format&fit=crop&q=80&w=800" },
  { name: "Латунь", imgPath: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=800" },
];`;

content = content.replace(/const techStackImgs = \[\s*\{ name: "Шпон Ореха"[\s\S]*?\];/, replacement);

fs.writeFileSync('src/constants/index.js', content);
