const fs = require('fs');

function replaceFile(path) {
  let content = fs.readFileSync(path, 'utf8');

  content = content.replace(/url\('\$\\{import\.meta\.env\.BASE_URL\\}images\/([^']+)'\)/g, (match, file) => {
    let newFile = file;
    if (file.endsWith('.jpg') || file.endsWith('.png')) {
      newFile = file.replace(/\.(jpg|png)$/, '.webp');
    }
    return `url(\${new URL('../assets/images/${newFile}', import.meta.url).href})`;
  });

  fs.writeFileSync(path, content);
}

replaceFile('src/pages/Catalog.jsx');
replaceFile('src/pages/Contacts.jsx');
