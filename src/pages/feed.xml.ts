import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const feedXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>BuildFitnessApp Engineering Briefings</title>
    <link>https://buildfitnessapp.com</link>
    <description>Technical updates on mobile health, wearable SDKs, offline CRDT sync, and iOS/Android health APIs.</description>
    <item>
      <title>iOS 18 HealthKit API & Background Delivery Technical Fact Sheet</title>
      <link>https://buildfitnessapp.com/platforms/ios-healthkit</link>
      <description>Key technical constraints, background observer frequencies, and entitlement guidelines for HealthKit.</description>
      <pubDate>Mon, 13 Jan 2025 00:00:00 GMT</pubDate>
    </item>
    <item>
      <title>Fitness App Development Competitor Benchmark Study (2025)</title>
      <link>https://buildfitnessapp.com/competitor-benchmark</link>
      <description>Comparative analysis of 7 mobile fitness agencies on pricing, hardware depth, and proof.</description>
      <pubDate>Wed, 15 Jan 2025 00:00:00 GMT</pubDate>
    </item>
  </channel>
</rss>`.trim();

  return new Response(feedXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
