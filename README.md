# N.K.S. Vassiliades: website

Rebuild of nksvasiliades.com, a family stainless steel and metalwork business in Limassol. Bilingual: English at `/`, Greek at `/el/`.

Static site built with [Astro](https://astro.build). No CMS, no cookies, no analytics.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Add `?nomotion=1` to any URL to skip animations, or `?intro=1` to replay the first-visit intro.

## Where things live

| Path | What |
| --- | --- |
| `src/data/site.js` | All copy, English and Greek, plus contact details, products, projects, clients, partners |
| `src/pages/[...lang]/` | One file per page; each builds twice (EN and EL) |
| `src/components/` | Header, footer title block, intro, gallery, lightbox, image with placeholder |
| `src/styles/global.css` | Design tokens, layout, every component style |
| `src/scripts/motion.js` | Intro, scroll fade-ins, the hero's stack of prints, mobile menu, photo lightbox, map, contact form |
| `src/content/privacy.*.md` | Privacy policy |
| `public/img/` | Web images (WebP), made by `npm run images` |
| `public/docs/` | Somfy catalogues and data sheets (PDF) |
| `scripts/images.mjs` | Turns the backup's photos into web images and writes `src/data/images.json` |
| `archive/` | Content audit of the old WordPress site (`AUDIT.md`), extracted text and media manifest. `archive/media/` (272 MB of originals) is kept local only |
| `astro.config.mjs` | Redirects from every old WordPress URL (EN and EL) to the new pages |

## Design notes

- Background: the matte blue of a workshop cutting mat, with its grid. Brand red `#b9231b` from the logo, static film grain.
- Titles in brushed stainless steel: a grey metal gradient clipped to the letters.
- Technical drawing details: crop marks on photos, FIG. captions, sheet numbers, a ruler timeline, and the footer as a drawing title block.
- Type: Literata for titles and labels, its italic for phone numbers, emails and addresses (letterhead style); Commissioner for text. All self-hosted, all with Greek.
- WhatsApp (+357 99 652187, message pre-filled) is the main call to action: pinned top right and the first button in the hero.
- Projects live on one page, each with a sentence or two and its photos; there are no separate project pages.
- `/type/` (not linked) opens the site with a typeface switcher across the top (five options, all with Greek); the choice holds while browsing. Close it with the ×.
- Traditional and simple on purpose: plain photo grids, a header that stays put, click a photo to enlarge it. Motion is limited to the first-visit intro, gentle fade-ins and hover states.
- Motion animates only opacity and transform. Everything respects `prefers-reduced-motion`.

## Deploy

`.github/workflows/pages.yml` publishes a preview to GitHub Pages on every push to `main`. Pages carry `noindex` until the client approves; build with `INDEX=1` to allow indexing. For the real domain, build with no `BASE_PATH` and point nksvasiliades.com at the host.

## The contact form

It opens the visitor's email app with the message filled in (no server needed). To receive messages directly instead, point the form at a service such as Formspree or Web3Forms in `src/pages/[...lang]/contact.astro`.
