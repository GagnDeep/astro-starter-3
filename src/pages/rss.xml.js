import rss from '@astrojs/rss';

export async function GET(context) {
  const articles = [
    { slug: "what-is-the-lifetime-allowance", title: "What is the Lifetime Allowance in 2024?", query: "lifetime allowance 2024" },
    { slug: "401k-vs-ira", title: "401(k) vs IRA: Which Should You Fund First?", query: "401k vs ira" },
  ];

  return rss({
    title: 'Institute of Retirement',
    description: 'Clear, credible, plain-spoken retirement planning resources.',
    site: context.site || 'https://instituteofretirement.com',
    items: articles.map((post) => ({
      title: post.title,
      pubDate: new Date('2024-03-15'),
      description: `A detailed, unbiased guide on ${post.query}.`,
      link: `/articles/${post.slug}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
