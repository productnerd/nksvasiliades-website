# nksvasiliades.com: content audit for the rebuild

Source: `~/Downloads/nksvasil` (full cPanel account backup, dated 20 May 2021).
Everything in `content/` and `media/` was extracted from it on 16 Dec 2026.

## What the backup actually is

Not a folder of website files: it is the whole hosting account (site, three MySQL dumps, email, SSL keys, logs).

- **Live site:** WordPress, TemplateMonster theme #51347 on CherryFramework, bilingual EN/GR via Polylang. Galleries are Essential Grid, the hero is the Cherry slider.
- **Live database:** `nksvasil_vasiliades_new`. Last content edit 18 Apr 2019.
- `nksvasil_new_v2` is an older copy (up to Mar 2017) and `nksvasil_nk` is an empty 2015 false start. Neither holds anything the live DB lacks.
- `public_html/wp-admin.tar.gz` (648 MB) is misnamed: it is a July 2020 snapshot of `wp-content`. It adds nothing.

## Is all the media in?

**Yes, with three exceptions.** 1,011 of the 1,014 media references on live pages resolve to files in the backup.

| | |
|---|---|
| Missing | 3 Somfy brochure PDFs: swinging gates (EN and GR) and sliding gates (EN). These are manufacturer docs, so get current versions from Somfy. |
| Mangled names | 690 Greek-named files had their names garbled on the old server (UTF-8 read as Windows-1253). Every one is decodable. The export restores the real names. |
| Used images | 454 images plus 14 PDFs. 146 are under 800 px (logos and thumbnails), 293 are 800 to 1,599 px, and only 15 are 1,600 px or more. Gallery photos are about 800 px web copies: fine for grids, soft for full-width or retina. |
| Unused photos | 104 real job photos were uploaded but never placed on a page, and 45 of them are 1,600 px+. They are in `media/_unused-originals/`. |
| Hero slides | 1170×440 with a black text panel baked into the left half. Only the right half is usable. |
| Logo | Only a 300 px PNG (`media/brand/new-logo.png`). No vector. |

**Ask the client for:** a vector logo, original high-res photos, any projects since 2016, and the Somfy PDFs if they still sell Somfy.

## Sitemap (live, both languages)

```
Header
1  Home                 /en/                     /el/
2  About Us             /en/about-us/            /el/η-εταιρεία/
   └ Our premises       …/our-premises/          …/τα-γραφεια-μασ/      gallery only, 11 photos
3  Services             /en/services/            /el/υπηρεσίες/
4  Portfolio            /en/portfolio-2/         /el/portfolio-gr/      5 projects
5  Clients              /en/clients/             /el/πελάτες-2/         32 logos
6  Associates           /en/associates/          /el/συνεργάτες-2/
7  Products             /en/products/            /el/προϊόντα/          11 categories
8  Somfy                /en/somfy/               /el/somfy-2/           PDF list + 26 photos
9  Contact              /en/contacts/            /el/επικοινωνία/

Footer: Home · Disclaimer · Sitemap · Privacy Policy · Contact
```

**Home** = hero slider (4 slides) + "Featured projects" carousel (latest 6 projects) + 4 cards (About, Services, Clients, Products).

**Portfolio projects** (each has 1 to 3 sentences + 4 to 5 photos):
Modern residence in Latsia · Modern residence in Ekali · Piano gallery in Nicosia · Modern house in Anthoupoli · House in Trachoni.

**Product categories** (title + photo gallery only, no copy):

| Category | Photos |
|---|---|
| Stainless steel rail with glass | 106 |
| Bases, tables, furniture | 48 |
| Works of art | 47 |
| Staircase | 39 |
| Metal rails | 30 |
| Handrail | 23 |
| Stainless steel or steel rail with wood surface | 12 |
| Protective | 10 |
| Various brackets | 8 |
| Doors | 7 |
| Kitchens | 6 |

Each file in `content/` lists its old EN and GR URLs in the front matter, ready for 301 redirects.

## Global details (header, footer, contact)

- **Company:** N. K. S. Vassiliades LTD / Ν.Κ.Σ Βασιλειάδη ΛΤΔ. Family business, founded 2001 by Kyriakos Vassiliades.
- **SEO title:** "N.K.S Vasiliades | Stainless Steel Constructions Cyprus".
- **Meta description:** "Vassiliades is a family business which undertakes stainless steel constructions in Cyprus. Specifically house railings, store decorations, doors, stairs..."
- **Address:** Isaia 10, Agios Spyridonas, 3048 Limassol, Cyprus. Map pin 34.6689, 33.0030.
- **Phone:** 25 575025, 25 575231, 99 652187. **Fax:** 25 578970. **Email:** info@nksvasiliades.com
- **Contact form:** name*, email*, phone, message. Note under it: "We do not store your personal details."
- **Footer:** "© N. K. S. Vassiliades LTD 2017". There is also a cookie banner.
- **Colours:** red `#c43025` / `#c83327` (matches the logo) and yellow `#ffdc63` links, on a dark theme.

## Content problems to fix in the rebuild

1. **Disclaimer is empty** in both languages, yet it is linked in the footer.
2. **EN and GR don't match.**
   - Associates: GR lists 9 architects and 15 contractors, EN only 6 and 10.
   - Services: GR includes railings, EN doesn't.
   - Somfy: EN has 13 PDFs, GR has 4.
   - Privacy: two different documents. EN is a generic 2018 policy that says "K. S. Vassiliades LTD" and "ISAIA 103048"; GR is a 2016 cookie policy. Write one new GDPR policy.
3. **Numbers disagree:** "over 30 years" (Clients) vs "40 years of expertise" (About, Home).
4. **The English is a weak translation.** Examples: "pergoles", "rentilation", "safety classes", "Extrernal", "The bridge are joins", "Working from the age of twelve since March 2001 is the founder". Greek is the better master copy, though it has typos too ("παντώς", "ΑΝΟΞΟΙΔΩΤΟ").
5. **Stale:** the newest project is from 2016, the copyright says 2017, and slide 1 announces "Our New Offices".
6. **Personal details on About:** wife's name, five daughters, nine grandchildren. Confirm they still want these public.
7. **Junk slugs:** Various Brackets lives at `eum-iure-reprehenderit` (lorem ipsum), Staircase's slug ends in a Cyrillic "е", and there are `-2` suffixes everywhere.
8. **Theme demo leftovers not to migrate:** 4 team members, 3 testimonials, 7 FAQs, lorem-ipsum footer widget menus, the "Home old" and "Events" pages, and stock Depositphotos images.

## Sensitive data in the backup

The backup includes database passwords (`wp-config.php`), SSL and DKIM private keys, cPanel API tokens, a mailbox and user password hashes. Keep `~/Downloads/nksvasil` and `nksvasil.tar` offline and out of any repo. This folder holds none of that: only public page content and media.

## What's in this folder

- `content/`: one Markdown file per page, English and Greek side by side, with galleries listed in their original order.
  - `projects/`: the 5 portfolio projects.
  - `products/`: the 11 product categories.
  - `legal/`: privacy, disclaimer, sitemap page.
- `media/`: every file the live site uses, with real names, grouped by page (`products/<category>/01-…jpg` keeps gallery order).
  - `_unused-originals/`: the 104 never-used photos.
- `media-manifest.csv`: every file with its original upload path, where it was used, pixel size and KB. The 3 missing PDFs are listed as missing.
