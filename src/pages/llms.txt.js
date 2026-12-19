// llms.txt: a plain summary for AI assistants and agents (https://llmstxt.org).
import { company, products, projects, home, about } from '../data/site.js';
import { siteUrl } from '../lib/pages.js';

export function GET() {
  const body = `# ${company.en} (${company.el})

> Family metalwork business in Limassol, Cyprus, founded in 2001 by Kyriakos Vassiliades, who has worked in metal for over forty years. Makes stainless steel and metal constructions to measure: railings, staircases, handrails, doors, gates, kitchens, furniture and works of art, for homes, shops and public spaces across Cyprus and abroad. Also supplies and fits Somfy motors for gates and barriers.

## Contact
- WhatsApp: ${company.whatsapp.display} (https://wa.me/${company.whatsapp.number})
- Phone: ${company.phones.map((p) => p.display).join(', ')}
- Fax: ${company.fax}
- Email: ${company.email}
- Address: ${company.address.en.join(', ')} (${company.address.el.join(', ')})
- Map: ${company.geo.lat}, ${company.geo.lng}
- Languages: English, Greek

## Products
${products.map((p) => `- [${p.en}](${siteUrl(`products/${p.slug}/`, 'en')}): ${p.blurb.en}`).join('\n')}

## Projects
${projects.map((p) => `- [${p.title.en}, ${p.place.en}](${siteUrl(`projects/#${p.slug}`, 'en')}): ${p.text.en}`).join('\n')}

## Works of art
${home.artPlaces.map((p) => `- ${p.en}`).join('\n')}

## Pages
- [Home](${siteUrl('', 'en')}) · [Αρχική](${siteUrl('', 'el')})
- [About](${siteUrl('about/', 'en')}): ${about.description.en}
- [Clients and partners](${siteUrl('clients/', 'en')})
- [Somfy gate motors, catalogues and data sheets](${siteUrl('somfy/', 'en')})
- [Contact](${siteUrl('contact/', 'en')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
