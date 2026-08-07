const fs = require('fs');
let content = fs.readFileSync('src/constants/index.js', 'utf8');

const replacement = `const techStackImgs = [
  { name: "Шпон Ореха", imgPath: "./images/project1.png" },
  { name: "Мрамор Calacatta", imgPath: "./images/project2.png" },
  { name: "МДФ Эмаль", imgPath: "./images/project3.png" },
  { name: "Закаленное стекло", imgPath: "./images/exp1.png" },
  { name: "Латунь", imgPath: "./images/exp2.png" },
];`;

content = content.replace(/const techStackImgs = \[\s*\{ name: "Шпон Ореха"[\s\S]*?\];/, replacement);
fs.writeFileSync('src/constants/index.js', content);
