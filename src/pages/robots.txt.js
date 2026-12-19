// While the site is a preview nothing is crawled; build with INDEX=1 at launch to open it up.
import { siteUrl } from '../lib/pages.js';

export function GET() {
  const body = process.env.INDEX === '1'
    ? `User-agent: *\nAllow: /\nDisallow: /type/\n\nSitemap: ${siteUrl('sitemap.xml', 'en')}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
