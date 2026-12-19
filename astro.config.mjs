import { defineConfig } from 'astro/config';

// Old WordPress URLs (see archive/content front matter) → new pages, so links and search results keep working.
const old = {
  en: {
    '': '', 'services': 'products', 'about-us': 'about', 'about-us/our-premises': 'about', 'portfolio-2': 'products/#projects',
    'products': 'products', 'clients': '#clients', 'associates': '#clients', 'somfy': 'somfy', 'privacy-policy': 'privacy',
    'contacts': 'contact', 'disclaimer': 'privacy', 'sitemap': '',
    'products-view/handrail': 'products/handrails', 'products-view/doors': 'products/doors',
    'products-view/bases-tables-furniture': 'products/furniture', 'products-view/metal-rails': 'products/metal-railings',
    'products-view/kitchens': 'products/kitchens', 'products-view/stainless-steel-or-steel-rail-with-surface-from-wood': 'products/wood-railings',
    'products-view/protective': 'products/protective', 'products-view/staircasе': 'products/staircases',
    'products-view/works-of-art': 'products/works-of-art', 'products-view/stainless-steel-rail-with-glass': 'products/glass-railings',
    'products-view/eum-iure-reprehenderit': 'products/brackets',
    'portfolio/modern-house-in-anthoupoli': 'products/#anthoupoli', 'portfolio/modern-residence-in-latsia': 'products/#latsia',
    'portfolio/piano-gallery-in-nicosia': 'products/#piano-gallery-nicosia', 'portfolio/house-in-trachoni': 'products/#trachoni',
    'portfolio/modern-residence-in-ekali': 'products/#ekali',
  },
  el: {
    'υπηρεσίες': 'products', 'η-εταιρεία': 'about', 'η-εταιρεία/τα-γραφεια-μασ': 'about', 'portfolio-gr': 'products/#projects',
    'προϊόντα': 'products', 'πελάτες-2': '#clients', 'συνεργάτες-2': '#clients', 'somfy-2': 'somfy',
    'πολιτική-προστασίας-δεδομένων': 'privacy', 'επικοινωνία': 'contact', 'αποποίηση': 'privacy', 'χάρτης-σελίδας': '',
    'products-view/χειρολαβεσ': 'products/handrails', 'products-view/πορτεσ': 'products/doors',
    'products-view/βασεισ-τραπεζια-επιπλα': 'products/furniture', 'products-view/καγγελα-μεταλλικα': 'products/metal-railings',
    'products-view/κουζινεσ': 'products/kitchens', 'products-view/καγγελα-απο-ανοξοιδωτο-χαλυβα-η-μεταλ': 'products/wood-railings',
    'products-view/προστατευτικα': 'products/protective', 'products-view/σκαλεσ': 'products/staircases',
    'products-view/εργα-τεχνη': 'products/works-of-art', 'products-view/καγγελα-απο-ανοξειδωτο-χαλυβα-και-γυα': 'products/glass-railings',
    'products-view/διαφορα-πρακεττα': 'products/brackets',
    'portfolio-el/μοντέρνα-κατοικία-στην-ανθούπολη': 'products/#anthoupoli', 'portfolio-el/μοντέρνα-κατοικία-στα-λατσιά': 'products/#latsia',
    'portfolio-el/γκαλερι-πιάνου-στην-λευκωσία': 'products/#piano-gallery-nicosia', 'portfolio-el/οικία-στο-τραχώνι': 'products/#trachoni',
    'portfolio-el/μοντέρνα-κατοικία-στην-εκάλη': 'products/#ekali',
  },
};
const slash = (p) => (!p || p.includes('#') ? p : `${p}/`);
const base = (process.env.BASE_PATH || '').replace(/\/$/, ''); // Astro prefixes sources with the base, not destinations
const redirects = Object.fromEntries([
  ...Object.entries(old.en).map(([from, to]) => [`/en/${slash(from)}`, `${base}/${slash(to)}`]),
  ...Object.entries(old.el).map(([from, to]) => [`/el/${slash(from)}`, `${base}/el/${slash(to)}`]),
  // projects now live on the products page
  ['/projects/', `${base}/products/#projects`],
  ['/el/projects/', `${base}/el/products/#projects`],
  ['/clients/', `${base}/#clients`],
  ['/el/clients/', `${base}/el/#clients`],
]);

// SITE_URL and BASE_PATH let the same build run at the domain root or under a GitHub Pages project path.
export default defineConfig({
  site: process.env.SITE_URL || 'https://nksvasiliades.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  redirects,
});
