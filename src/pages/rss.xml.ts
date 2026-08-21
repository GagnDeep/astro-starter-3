import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context: any) {
  const news = await getCollection('news');

  return rss({
    title: 'AEROSPACE UAE | Procurement Intelligence & Trade Feed',
    description: 'Authoritative defense procurement analysis, Tawazun offset framework updates, and UAE aerospace supply chain intelligence.',
    site: context.site || 'https://aerospaceuae.com',
    items: news.map((article) => ({
      title: article.data.title,
      pubDate: new Date(article.data.date),
      description: article.data.summary,
      author: `${article.data.author} (${article.data.author_title})`,
      link: `/news/${article.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
