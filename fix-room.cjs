const fs = require('fs');

let content = fs.readFileSync('src/components/models/hero_models/Room.jsx', 'utf8');
content = content.replace(/"images\/textures\/mat1\.png"/, '`${import.meta.env.BASE_URL}images/textures/mat1.png`');
content = content.replace(/"models\/optimized-room\.glb"/g, '`${import.meta.env.BASE_URL}models/optimized-room.glb`');
fs.writeFileSync('src/components/models/hero_models/Room.jsx', content, 'utf8');

// We also need to fix computer.glb if present
if (fs.existsSync('src/components/models/contact/Computer.jsx')) {
  let comp = fs.readFileSync('src/components/models/contact/Computer.jsx', 'utf8');
  comp = comp.replace(/"models\/computer-optimized-transformed\.glb"/g, '`${import.meta.env.BASE_URL}models/computer-optimized-transformed.glb`');
  fs.writeFileSync('src/components/models/contact/Computer.jsx', comp, 'utf8');
}
