const fs = require('fs');

let content = fs.readFileSync('src/constants/index.js', 'utf8');

const regex = /\$\{import\.meta\.env\.BASE_URL\}images\/([^`]+)/g;

content = content.replace(regex, (match, path) => {
  let newDir = '../assets/images/';
  let newName = path;

  // Remap logic
  if (path.startsWith('logos/company-logo')) {
    newDir = '../assets/svgs/';
    newName = path.replace('logos/', '').replace('.png', '.svg');
  } else if (['insta.png', 'fb.png', 'x.png', 'linkedin.png', 'seo.png', 'chat.png', 'time.png', 'star.png', 'logo1.png', 'logo2.png', 'logo3.png'].includes(path)) {
    newDir = '../assets/svgs/';
    newName = path.replace('.png', '.svg');
  } else if (path.endsWith('.jpg') || path.endsWith('.png')) {
    newName = path.replace(/\.(png|jpg|jpeg)$/, '.webp');
  }
  
  return `\${new URL('${newDir}${newName}', import.meta.url).href}`;
});

// Since the new URL is inside a template string `${...}`, if we replace the inside, it becomes `${new URL(...).href}`.
// Let's actually replace the entire backtick template string so it's cleaner:
// `` `${import.meta.env.BASE_URL}images/ideas.svg` `` -> `new URL('../assets/images/ideas.svg', import.meta.url).href`
