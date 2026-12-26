// Makes web-sized copies of the large originals. Run once after adding a new image:
//   node scripts/optimise-images.mjs
// Writes <name>.webp (display) and, for gallery renders, <name>-full.jpg (lightbox and download).
import sharp from 'sharp';
import fs from 'node:fs';

const I = 'public/images/';
const S3 = 'https://ipagevision.s3.ap-south-1.amazonaws.com/';
const gallery = {
  'tengah-living': S3 + 'R8.jpg', 'tengah-foyer': S3 + 'R7.jpg',
  'punggol-living': S3 + 'HDB+8.jpg', 'punggol-bedroom-1': S3 + 'HDB+9.jpg', 'punggol-bedroom-2': S3 + 'HDB+10.jpg',
  'punggol-kitchen': S3 + 'HDB+11.jpg', 'punggol-bathroom-1': S3 + 'HDB+12.jpg', 'punggol-bathroom-2': S3 + 'HDB+13.jpg',
  'maisonette-living': I + '8.png', 'maisonette-master-bedroom': I + '12.png',
  'maisonette-bathroom': I + 'Bathroom (HDB M).png', 'maisonette-kitchen': I + 'Kitchen (HDB M).png',
  'bungalow-living': I + '1.png', 'bungalow-master-bedroom': I + 'gd.png', 'bungalow-guest-bedroom-1': I + 'Bedroom (Bungalow).png',
  'bungalow-dining': I + 'Dining (Bungalow).png', 'bungalow-guest-bedroom-2': I + 'Guest Bedroom (Bungalow).png',
};
const sections = {
  team: 'team.jpeg', services: 'sdd.png', workflow: 'Workflow.jpeg', careers: 'Join Our Team.jpeg',
  academy: 'IPage Vision Academy.jpeg', partners: 'Our Partners.jpeg', 'anvita-high9': 'high9-slider-4.jpg.jpeg',
};
const load = async (src) => src.startsWith('http') ? Buffer.from(await (await fetch(src)).arrayBuffer()) : fs.readFileSync(src);
const size = (width) => ({ width, withoutEnlargement: true });
const out = 'public/img/';

for (const [name, src] of Object.entries(gallery)) {
  const b = await load(src);
  await sharp(b).rotate().resize(size(1200)).webp({ quality: 78 }).toFile(`${out}${name}.webp`);
  await sharp(b).rotate().resize(size(2400)).jpeg({ quality: 85, mozjpeg: true }).toFile(`${out}${name}-full.jpg`);
}
for (const [name, src] of Object.entries(sections)) {
  await sharp(await load(I + src)).rotate().resize(size(1200)).webp({ quality: 78 }).toFile(`${out}${name}.webp`);
}
const hero = await load(I + '8.png');
await sharp(hero).resize(size(2400)).webp({ quality: 80 }).toFile(out + 'hero.webp');
await sharp(hero).resize({ width: 900, height: 1400, fit: 'cover' }).webp({ quality: 76 }).toFile(out + 'hero-phone.webp');
await sharp(hero).resize({ width: 1200, height: 630, fit: 'cover' }).jpeg({ quality: 82 }).toFile(out + 'share.jpg');
