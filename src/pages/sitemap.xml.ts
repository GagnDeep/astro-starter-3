import site from '../../data/site.json';

export async function GET() {
  const pages = [
    "",
    "/services/",
    "/services/us-real-estate-structuring/",
    "/services/us-estate-tax-mitigation/",
    "/services/difc-adgm-spv-frameworks/",
    "/services/fatca-crs-compliance/",
    "/services/family-office-governance/",
    "/services/pre-immigration-tax-planning/",
    "/insights/",
    "/insights/us-uae-tax-matrix/",
    "/insights/firpta-withholding-guide/",
    "/insights/us-corporate-transparency-act/",
    "/insights/uae-corporate-tax-foreign-income/",
    "/tools/structure-selector/",
    "/tools/residency-days-tracker/",
    "/regulatory-disclaimers/",
    "/consultation/"
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${pages
    .map(
      (path) => `
  <url>
    <loc>${site.url}${path}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${path === "" ? "1.0" : "0.8"}</priority>
  </url>`
    )
    .join("")}
</urlset>`;

  return new Response(sitemapXml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
