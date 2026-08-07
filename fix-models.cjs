const fs = require('fs');

let content = fs.readFileSync('src/constants/index.js', 'utf8');
content = content.replace(/"models\/([a-zA-Z0-9_.\-\/]+)"/g, '`${import.meta.env.BASE_URL}models/$1`');
fs.writeFileSync('src/constants/index.js', content, 'utf8');
