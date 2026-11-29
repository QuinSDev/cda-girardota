// Genera imágenes derivadas de las fotos reales: recorte de detalle, imagen para compartir y favicon.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

await sharp('src/assets/instalacion_interna_1.jpeg')
  .extract({ left: 830, top: 560, width: 430, height: 260 })
  .jpeg({ quality: 90 }).toFile('src/assets/detalle-frenos.jpg');

const logo = await sharp('src/assets/logo-cda-girardota.svg').resize(420).png().toBuffer();
const placa = await sharp({ create: { width: 480, height: 200, channels: 4, background: '#FFFFFF' } })
  .composite([{ input: logo, gravity: 'center' }]).png().toBuffer();
const linea = await sharp({ create: { width: 1200, height: 10, channels: 4, background: '#F2B200' } }).png().toBuffer();
await sharp('src/assets/instalacion-externa_1.jpg')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .modulate({ saturation: 0.85 })
  .composite([{ input: placa, left: 48, top: 382 }, { input: linea, left: 0, top: 620 }])
  .jpeg({ quality: 82 }).toFile('public/og.jpg');

// Favicon: solo las letras "CDA" del logo oficial (trazo negro), sobre placa blanca.
const svg = readFileSync('src/assets/logo-cda-girardota.svg', 'utf8');
const negro = svg.match(/<path id="negro"[^>]*\/>/)[0];
writeFileSync('public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -40 620 620"><rect x="60" y="-40" width="620" height="620" fill="#fff"/><rect x="60" y="500" width="620" height="80" fill="#B60505"/>${negro}</svg>`);
console.log('ok');
