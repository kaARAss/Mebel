const fs = require('fs');
let content = fs.readFileSync('src/components/models/contact/Computer.jsx', 'utf8');

content = content.replace("useGLTF(`${import.meta.env.BASE_URL}models/computer-optimized-transformed.glb`)", "useGLTF(new URL('../../../assets/models/computer-optimized-transformed.glb', import.meta.url).href)");
content = content.replace("useGLTF.preload(`${import.meta.env.BASE_URL}models/computer-optimized-transformed.glb`)", "useGLTF.preload(new URL('../../../assets/models/computer-optimized-transformed.glb', import.meta.url).href)");

fs.writeFileSync('src/components/models/contact/Computer.jsx', content);
