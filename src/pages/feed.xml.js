import site from '../../data/site.json';
import rss from '@astrojs/rss';

export async function GET() {
  const researchItems = [
    {
      title: "US–UAE Bilateral Tax & Withholding Analysis (No Bilateral Tax Treaty)",
      description: "Detailed analysis of withholding rates, 30% statutory FDAP withholding, US tax code provisions, and mitigation through DIFC/ADGM entity structures.",
      link: "/insights/us-uae-tax-matrix/",
      pubDate: new Date("2024-10-24"),
    },
    {
      title: "FIRPTA 15% Tax Withholding & Structuring Guide for Foreign Investors",
      description: "Practical legal and financial framework for mitigating or structuring around FIRPTA withholding when acquiring US real property interest.",
      link: "/insights/firpta-withholding-guide/",
      pubDate: new Date("2024-10-20"),
    },
    {
      title: "US Corporate Transparency Act (CTA) & Beneficial Ownership Reporting",
      description: "BOI reporting obligations for foreign entities holding US corporate interests, including FinCEN exemptions and compliance protocols.",
      link: "/insights/us-corporate-transparency-act/",
      pubDate: new Date("2024-10-15"),
    },
    {
      title: "UAE Federal Decree-Law No. 47 Corporate Tax & Foreign Sourced Income",
      description: "Analysis of 9% corporate tax implications on Gulf family office investment structures holding foreign equities and real estate.",
      link: "/insights/uae-corporate-tax-foreign-income/",
      pubDate: new Date("2024-10-10"),
    }
  ];

  return rss({
    title: site.title,
    description: site.description,
    site: site.url,
    items: researchItems.map((item) => ({
      link: item.link,
      title: item.title,
      description: item.description,
      pubDate: item.pubDate,
    })),
    customData: `<language>en-us</language>`,
  });
}
