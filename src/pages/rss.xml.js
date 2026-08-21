import rss from '@astrojs/rss';

export async function GET(context) {
  const posts = [
    {
      title: '2025 401(k), 403(b) & SECURE 2.0 Contribution & Catch-Up Rules',
      pubDate: new Date('2025-01-15'),
      description: 'Verified 2025 401(k) contribution limits ($23,500 deferral, $7,500 catch-up, $11,250 SECURE 2.0 special catch-up for ages 60-63). Cited IRS Notice 2024-80.',
      link: '/guides/401k-contribution-limits-2025',
    },
    {
      title: 'Backdoor & Mega-Backdoor Roth IRA Master Rules & Pro-Rata Pitfalls',
      pubDate: new Date('2025-01-15'),
      description: 'Step-by-step mechanical guide to high-income Roth conversions, Form 8606 reporting, aggregate IRA pro-rata tax traps, and employer plan mega-backdoor setups.',
      link: '/guides/backdoor-roth-ira-guide',
    },
    {
      title: 'Social Security Spousal, Survivor & Restricted Application Rules',
      pubDate: new Date('2025-01-15'),
      description: 'How spousal benefits interact with individual earnings records, the 50% max cap, survivor benefit step-ups, and 2025 COLA adjustments.',
      link: '/guides/social-security-spousal-survivor-benefits',
    },
    {
      title: 'Medicare IRMAA Brackets 2025: Income Thresholds & Surcharge Avoidance',
      pubDate: new Date('2025-01-15'),
      description: 'Complete 2025 Medicare Part B and Part D surcharge tables based on 2023 MAGI tiering, line-item tax planning, and Form SSA-44 appeals.',
      link: '/guides/medicare-irmaa-brackets-tax-strategies',
    },
    {
      title: 'SECURE 2.0 RMD Age Timelines (73 to 75), Penalties & QCD Rules',
      pubDate: new Date('2025-01-15'),
      description: 'Understanding your exact RMD start age based on birth cohort, reduced 15% missed RMD penalties, and utilizing Qualified Charitable Distributions (QCDs) up to $108,000.',
      link: '/guides/secure-2-rmd-rules-age-73-75',
    }
  ];

  return rss({
    title: 'Institute of Retirement | Publication Feed',
    description: 'Tax-aware retirement planning guides, calculator updates, and fiduciary advisor insights.',
    site: context.site,
    items: posts,
    customData: `<language>en-us</language>`,
  });
}
