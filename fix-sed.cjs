const fs = require('fs');

function replace(path) {
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace("url('${import.meta.env.BASE_URL}images/furniture-bg.jpg')", "url(${new URL('../assets/images/furniture-bg.webp', import.meta.url).href})");
  fs.writeFileSync(path, content);
}
replace('src/pages/Contacts.jsx');
replace('src/pages/Catalog.jsx');
