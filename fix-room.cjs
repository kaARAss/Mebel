const fs = require('fs');
let content = fs.readFileSync('src/components/models/hero_models/Room.jsx', 'utf8');

// Replace GLTF model path
content = content.replace("useGLTF(`${import.meta.env.BASE_URL}models/optimized-room.glb`)", "useGLTF(new URL('../../../assets/models/optimized-room.glb', import.meta.url).href)");
content = content.replace("useGLTF.preload(`${import.meta.env.BASE_URL}models/optimized-room.glb`)", "useGLTF.preload(new URL('../../../assets/models/optimized-room.glb', import.meta.url).href)");

// Replace texture path
content = content.replace("useTexture(`${import.meta.env.BASE_URL}images/textures/mat1.png`)", "useTexture(new URL('../../../assets/images/textures/mat1.webp', import.meta.url).href)");

fs.writeFileSync('src/components/models/hero_models/Room.jsx', content);
