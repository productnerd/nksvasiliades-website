// sitemap.xml with English/Greek alternates for every page.
import { PAGES, siteUrl } from '../lib/pages.js';

export function GET() {
  const alt = (p) => ['en', 'el'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl(p, l)}"/>`).join('');
  const urls = PAGES.flatMap((p) => ['en', 'el'].map((l) => `<url><loc>${siteUrl(p, l)}</loc>${alt(p)}</url>`)).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
