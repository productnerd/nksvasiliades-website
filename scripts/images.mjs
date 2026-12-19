// Builds web images from the backup archive (archive/media, local only) into public/img
// and writes src/data/images.json (size + dominant colour per image, for layout and placeholders).
// Run: npm run images
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'archive/media';
const OUT = 'public/img';
const UNUSED = `${SRC}/_unused-originals/2016-09`;

const PRODUCTS = {
  staircase: 'staircases',
  'stainless-steel-rail-with-glass': 'glass-railings',
  'metal-rails': 'metal-railings',
  'stainless-steel-or-steel-rail-with-surface-from-wood': 'wood-railings',
  handrail: 'handrails',
  doors: 'doors',
  protective: 'protective',
  kitchens: 'kitchens',
  'bases-tables-furniture': 'furniture',
  'works-of-art': 'works-of-art',
  'various-brackets': 'brackets',
};
const PROJECTS = {
  'modern-residence-in-latsia': 'latsia',
  'modern-residence-in-ekali': 'ekali',
  'piano-gallery-in-nicosia': 'piano-gallery-nicosia',
  'modern-house-in-anthoupoli': 'anthoupoli',
  'house-in-trachoni': 'trachoni',
};
// Hand-picked high-res shots for the large moments (hero, feature bands).
const FEATURES = {
  'spiral-stair': `${UNUSED}/20150604_183905.jpg`,
  'floating-stair': `${UNUSED}/Φωτογραφία0309.jpg`,
  'perforated-facade': `${UNUSED}/20150326_151503.jpg`,
  'column-stair': `${SRC}/products/staircase/01-20160906_170234.jpg`,
  'glass-entrance': `${UNUSED}/20150421_195038.jpg`,
  'ornate-stair': `${UNUSED}/20150911_160003.jpg`,
  'steel-stair': `${UNUSED}/20131107_104508.jpg`,
  'black-gate': `${SRC}/products/metal-rails/02-20131107_104024.jpg`,
};

const data = {};
const ls = async (dir) => (await fs.readdir(dir)).filter((f) => /\.(jpe?g|png|gif)$/i.test(f)).sort();

async function make(src, key, widths, { png = false } = {}) {
  const img = sharp(src, { failOn: 'none' }).rotate(); // rotate() applies EXIF orientation
  const { data: buf, info } = await img.toBuffer({ resolveWithObject: true });
  const { dominant } = await sharp(buf).stats();
  const sizes = [...new Set(widths.map((w) => Math.min(w, info.width)))];
  await fs.mkdir(path.dirname(`${OUT}/${key}`), { recursive: true });
  for (const w of sizes) {
    const p = sharp(buf).resize({ width: w, withoutEnlargement: true });
    await (png ? p.png({ compressionLevel: 9 }) : p.webp({ quality: 78, effort: 5 })).toFile(`${OUT}/${key}-${w}.${png ? 'png' : 'webp'}`);
  }
  const hex = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
  return { src: key, w: info.width, h: info.height, c: hex, sizes };
}

async function group(name, dir, files, widths) {
  const items = [];
  for (const [i, f] of files.entries()) items.push(await make(`${dir}/${f}`, `${name}/${String(i).padStart(2, '0')}`, widths));
  data[name] = items;
}

// product categories and projects: 00-* is the cover, the rest is the gallery in original order
for (const [from, to] of Object.entries({ ...Object.fromEntries(Object.entries(PRODUCTS).map(([a, b]) => [`products/${a}`, `products/${b}`])),
  ...Object.fromEntries(Object.entries(PROJECTS).map(([a, b]) => [`projects/${a}`, `projects/${b}`])) })) {
  await group(to, `${SRC}/${from}`, await ls(`${SRC}/${from}`), [640, 1280]);
}
await group('workshop', `${SRC}/premises`, await ls(`${SRC}/premises`), [640, 1280]);
await group('somfy', `${SRC}/somfy`, await ls(`${SRC}/somfy`), [480]);
await group('about', `${SRC}/about`, ['about-us-image.jpg'], [640]);
// client logos keep their names so the client list can refer to them
data.clients = {};
for (const f of await ls(`${SRC}/clients`)) data.clients[f] = await make(`${SRC}/clients/${f}`, `clients/${f.replace(/\.\w+$/, '').toLowerCase()}`, [320]);
// logos of the places where the works of art stand (downloaded from each organisation's own website)
data.artLogos = {};
for (const f of await ls(`${SRC}/art-logos`)) data.artLogos[f] = await make(`${SRC}/art-logos/${f}`, `art-logos/${f.replace(/\.\w+$/, '')}`, [320]);
// heritage: old film scans of the workshop and early jobs, from the family archive
await group('heritage', `${UNUSED.replace('2016-09', '2016-02')}`, ['0003.jpg', '0061.jpg', '0050.jpg', '0053.jpg'], [640, 1280]);
data.features = {};
for (const [k, f] of Object.entries(FEATURES)) data.features[k] = await make(f, `features/${k}`, [800, 1400, 2000]);

// logo: the original was drawn for the old dark site (light fan lines, white subtitle), so it is used as is
await fs.mkdir(`${OUT}/brand`, { recursive: true });
await fs.copyFile(`${SRC}/brand/new-logo.png`, `${OUT}/brand/logo.png`);

// Somfy documents with readable ASCII names (3 of the original PDFs are missing from the backup)
const DOCS = {
  'ΓΑΛΛΙΚΟΙ-ΜΗΧΑΝΙΣΜΟΙ-SOMFY-ΓΙΑ-ΜΠΑΡΕΣ_ENGLISH.pdf': 'somfy-motors-for-barriers-en.pdf',
  'ΓΑΛΛΙΚΟΙ-ΜΗΧΑΝΙΣΜΟΙ-SOMFY-ΓΙΑ-ΜΠΑΡΕΣ.pdf': 'somfy-motors-for-barriers-el.pdf',
  'ΓΑΛΛΙΚΟΙ-ΜΗΧΑΝΙΣΜΟΙ-SOMFY-ΓΙΑ-ΣΥΡΟΜΕΝΕΣ-ΚΑΓΚΕΛΟΠΟΡΤΕΣ.pdf': 'somfy-motors-for-sliding-gates-el.pdf',
  'ΤΡΟΠΟΙ-ΛΕΙΤΟΥΡΓΙΑΣ-ΚΑΓΚΕΛΟΠΟΡΤΑΣ.pdf': 'gate-operating-modes-el.pdf',
  'Somfy-Accessories-PDF-Catalogue.pdf': 'somfy-accessories-catalogue.pdf',
  'Somfy-Ixengo-PDF-Catalogue.pdf': 'somfy-ixengo-s-3s-rts-catalogue.pdf',
  'DATA-sheets-IXENGO-L.pdf': 'somfy-ixengo-l-230v-data-sheet.pdf',
  'DATA-sheets-IXENGO-S.pdf': 'somfy-ixengo-s-rts-data-sheet.pdf',
  'Somfy-Ixengo-CE-Document.pdf': 'somfy-ixengo-ce-declaration.pdf',
  'Somfy-Elixo-PDF-Catalogue.pdf': 'somfy-elixo-optimo-24v-rts-catalogue.pdf',
  'ELIXO-500-24V-RTS-data-sheet.pdf': 'somfy-elixo-500-24v-rts-data-sheet.pdf',
  'Somfy-Elixo-CE-Document.pdf': 'somfy-elixo-ce-declaration.pdf',
  'Somfy-Levixo-PDF-Catalogue.pdf': 'somfy-levixo-catalogue.pdf',
  'Somfy-Levixo-CE-Document.pdf': 'somfy-levixo-ce-declaration.pdf',
};
await fs.mkdir('public/docs', { recursive: true });
data.docs = {};
for (const [from, to] of Object.entries(DOCS)) {
  await fs.copyFile(`${SRC}/somfy/${from}`, `public/docs/${to}`);
  data.docs[to] = { kb: Math.round((await fs.stat(`public/docs/${to}`)).size / 1024) };
}

await fs.mkdir('src/data', { recursive: true });
await fs.writeFile('src/data/images.json', JSON.stringify(data, null, 1));
const n = Object.values(data).reduce((a, v) => a + (Array.isArray(v) ? v.length : Object.keys(v).length), 0);
console.log('images + docs:', n);
