import images from '../data/images.json';
import { company } from '../data/site.js';

export const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

// Every page exists twice: English at the root, Greek under /el/.
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'el' } }];
export const langOf = (param) => (param === 'el' ? 'el' : 'en');

/** Link to a page in a language. `path` has no leading slash: '', 'about/', 'products/doors/'. */
export const href = (path, lang) => BASE + (lang === 'el' ? 'el/' : '') + path;
export const asset = (path) => BASE + path;

/** Greek capitals drop the tonos. Use for any text shown in uppercase. */
export const caps = (s, lang) => (lang === 'el' ? s.normalize('NFD').replace(/\u0301/g, '').normalize('NFC') : s);

export const img = images;
export const imgSrc = (im, w = im.sizes.at(-1)) => `${BASE}img/${im.src}-${w}.webp`;
export const imgSrcset = (im) => im.sizes.map((w) => `${imgSrc(im, w)} ${w}w`).join(', ');

/** Page index used for the drawing-sheet numbers in headers and the footer title block. */
export const SHEETS = ['', 'products/', 'projects/', 'about/', 'clients/', 'somfy/', 'contact/', 'privacy/'];
export const sheetOf = (path) => {
  const i = SHEETS.findLastIndex((p) => path.startsWith(p));
  return String(i + 1).padStart(2, '0');
};
export const pad = (n) => String(n).padStart(2, '0');

/** WhatsApp chat with the business, message pre-filled in the page's language. */
export const waHref = (lang) => `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(company.whatsapp.message[lang])}`;
