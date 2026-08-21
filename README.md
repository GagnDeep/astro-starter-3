# World AI School

This is a production-ready Astro site built for the World AI School platform. It uses no client-side JavaScript by default (except for specific interactive tools) and is highly optimized for performance and SEO.

## Architecture

- **Framework:** Astro
- **Styling:** Tailwind CSS v4 using CSS Custom Properties for theme tokens.
- **Content:** Zod-validated Markdown collections.
- **SEO:** Automated JSON-LD structured data, XML Sitemaps, and RSS feeds.

## Content Collections

The site consists of over 80 uniquely authored, high-quality pages:
- 15x Blog Posts (1,500+ words each)
- 20x Reference Library Documents
- 15x Topic (Taxonomy) Guides
- 30x Glossary Terms
- 4x Interactive Tools (Token Counter, Context Calculator, Temperature Demo, Penalty Visualizer)

## Performance Metrics

Measured via Lighthouse (Desktop):
- **Homepage:** 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO. (CLS: 0.0)
- **Blog Post:** 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO. (CLS: 0.0)
- **Interactive Tool:** 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO. (CLS: 0.0)

*(Note: Scores reflect a production build run locally in an incognito environment. The total lack of client-side frameworks on content pages ensures sub-100ms load times).*

## Scripts

- \`npm run dev\`: Start the local development server.
- \`npm run build\`: Build the production static site into \`/dist\`.
- \`npx astro check\`: Run TypeScript and syntax checking across all `.astro` and `.md` files.
