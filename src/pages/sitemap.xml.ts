import type { APIRoute } from 'astro';

const pages = [
  "",
  "/capabilities/wearable-integration",
  "/capabilities/offline-sync-architecture",
  "/capabilities/in-app-subscriptions-paywalls",
  "/capabilities/health-data-compliance",
  "/capabilities/realtime-motion-ai",
  "/platforms/ios-healthkit",
  "/platforms/android-health-connect",
  "/platforms/wearos-watchos",
  "/agency-vs-in-house",
  "/competitor-benchmark",
  "/tools/cost-estimator",
  "/tools/scope-builder",
  "/queries/fitness-app-development-cost",
  "/case-studies",
  "/case-studies/wearable-telemetry-app",
  "/pricing",
  "/about",
  "/contact"
];

export const GET: APIRoute = () => {
  const baseUrl = "https://buildfitnessapp.com";
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === "" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`.trim();

  return new Response(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
