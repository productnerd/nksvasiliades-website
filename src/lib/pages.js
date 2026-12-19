// Every indexable page path (without the language prefix), for the sitemap and llms.txt.
import { products } from '../data/site.js';

export const PAGES = ['', 'products/', ...products.map((p) => `products/${p.slug}/`), 'projects/', 'about/', 'clients/', 'somfy/', 'contact/', 'privacy/'];
export const siteUrl = (path, lang) =>
  new URL(`${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${lang === 'el' ? 'el/' : ''}${path}`, import.meta.env.SITE).href;
