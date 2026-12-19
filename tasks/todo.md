# Rebuild: nksvasiliades.com

## Plan
- [x] Audit the backup, extract text, sitemap and media (`archive/AUDIT.md`)
- [x] Set the design direction from the brand (logo red, dark site, drawing-sheet details)
- [x] Optimise images for the web (`scripts/images.mjs`: 272 MB of originals to 25 MB WebP)
- [x] Build the bilingual site: home, products (11), projects (5), about, clients and partners, Somfy, contact, privacy, 404
- [x] Loading intro, scroll reveals, masked headlines, lightbox, cursor preview, marquees, view transitions
- [x] Verify in the browser at 1440 px and 375 px, EN and EL, no horizontal overflow
- [x] Redirects from all old WordPress URLs
- [ ] Client to confirm: family details on the About page, new privacy text, final contact form route
- [ ] Ask the client for a vector logo, original high-res photos and projects since 2016
- [ ] Photos of the works of art at the Cyprus Sport Organisation and the Hellenic Bank headquarters (placeholders on Our Story, marked PLACEHOLDER in about.astro)
- [ ] Publish a preview, then move to the real domain

## Review (16 Dec 2026)
- 49 pages build cleanly; redirects work at the domain root and under a GitHub Pages base path.
- Old photos are mostly 800 px wide, so layouts never show them much larger than that. The hero uses one of the few high-res shots.
- The original logo was made for the old dark site, so it is used as is.
