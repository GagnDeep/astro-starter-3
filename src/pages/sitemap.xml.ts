import { getCollection } from 'astro:content';

export async function GET(context: any) {
  const siteUrl = 'https://mostprivatephone.com';

  const staticPages = [
    '',
    '/devices',
    '/concepts',
    '/guides',
    '/tools',
    '/posts',
    '/compare',
    '/glossary',
    '/about',
    '/faq',
    '/contact',
    '/privacy',
    '/legal',
    '/tools/threat-model-quiz',
    '/tools/device-checker',
    '/tools/os-matrix',
    '/tools/app-alternatives',
  ];

  const devices = await getCollection('devices');
  const concepts = await getCollection('concepts');
  const guides = await getCollection('guides');
  const posts = await getCollection('posts');
  const comparisons = await getCollection('comparisons');

  const deviceUrls = devices.map(d => `/devices/${d.id.replace('.md', '')}`);
  const conceptUrls = concepts.map(c => `/concepts/${c.id.replace('.md', '')}`);
  const guideUrls = guides.map(g => `/guides/${g.id.replace('.md', '')}`);
  const postUrls = posts.map(p => `/posts/${p.id.replace('.md', '')}`);
  const compareUrls = comparisons.map(c => `/compare/${c.id.replace('.md', '')}`);

  const allUrls = [
    ...staticPages,
    ...deviceUrls,
    ...conceptUrls,
    ...guideUrls,
    ...postUrls,
    ...compareUrls,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    url => `  <url>
    <loc>${siteUrl}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url === '' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
