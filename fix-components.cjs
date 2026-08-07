const fs = require('fs');

function replaceFile(path) {
  let content = fs.readFileSync(path, 'utf8');

  // Replace all BASE_URL with new URL
  const regex = /`\$\{import\.meta\.env\.BASE_URL\}(images|catalog)\/([^`]+)`/g;
  content = content.replace(regex, (match, folder, file) => {
    let newFolder = folder === 'catalog' ? '../assets/catalog/' : '../assets/images/';
    let newFile = file;

    if (file.endsWith('.jpg') || file.endsWith('.png')) {
      newFile = file.replace(/\.(jpg|png)$/, '.webp');
    }
    
    // Check if we need to adjust relative path based on file location
    let depth = path.split('/').length - 2; // src/components/Button.jsx -> depth=1
    let prefix = '../'.repeat(depth);
    if (path.includes('src/pages')) prefix = '../';
    if (path.includes('src/sections')) prefix = '../';
    if (path.includes('src/components')) prefix = '../';
    
    return `new URL('${prefix}assets/${folder === 'catalog' ? 'catalog/' : 'images/'}${newFile}', import.meta.url).href`;
  });

  fs.writeFileSync(path, content);
}

replaceFile('src/components/Button.jsx');
replaceFile('src/pages/Catalog.jsx');
replaceFile('src/pages/Contacts.jsx');
replaceFile('src/sections/Contact.jsx');
replaceFile('src/sections/ShowcaseSection.jsx');
