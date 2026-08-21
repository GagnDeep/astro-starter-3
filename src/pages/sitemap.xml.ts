import type { APIRoute } from 'astro';

const pages = [
  '',
  'suppliers',
  'suppliers/edge-group',
  'suppliers/strata-manufacturing',
  'suppliers/sanad-group',
  'suppliers/tawazun-industrial-park',
  'suppliers/yahsat',
  'suppliers/calidus',
  'suppliers/adasi',
  'suppliers/ammroc',
  'categories',
  'categories/aerostructures-composites',
  'categories/engine-component-mro',
  'categories/autonomous-uav',
  'categories/defense-electronics-c4isr',
  'categories/space-satcom',
  'news',
  'news/tawazun-2024-offset-framework-analysis',
  'news/strata-sanad-tier1-aerospace-supply-chain',
  'news/edge-group-autonomous-systems-expansion',
  'news/dubai-south-mro-hub-expansion-airshow',
  'rfi',
  'about',
  'advertise',
  'research/landscape'
];

export const GET: APIRoute = async () => {
  const siteUrl = 'https://aerospaceuae.com';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages.map(page => `
    <url>
      <loc>${siteUrl}/${page}${page ? '/' : ''}</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>${page === '' ? 'daily' : 'weekly'}</changefreq>
      <priority>${page === '' ? '1.0' : page.startsWith('suppliers') ? '0.9' : '0.8'}</priority>
    </url>
  `).join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
};
