const fs = require('fs');
let content = fs.readFileSync('src/constants/index.js', 'utf8');

const regex = /`\$\{import\.meta\.env\.BASE_URL\}models\/([^`]+)`/g;
content = content.replace(regex, (match, path) => {
  return `new URL('../assets/models/${path}', import.meta.url).href`;
});

fs.writeFileSync('src/constants/index.js', content);
