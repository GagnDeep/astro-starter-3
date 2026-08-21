import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  try {
    const posts = await getCollection('posts');
    return rss({
      title: 'CablePassport Insights',
      description: 'Expert analysis on the EU Digital Product Passport for the cable industry.',
      site: context.site,
      items: posts ? posts.map((post) => ({
        title: post.data.title,
        pubDate: post.data.datePublished,
        description: post.data.description,
        link: `/blog/${post.slug}/`,
      })) : [],
      customData: `<language>en-us</language>`,
    });
  } catch (e) {
    return rss({
      title: 'CablePassport Insights',
      description: 'Expert analysis on the EU Digital Product Passport for the cable industry.',
      site: context.site,
      items: [],
      customData: `<language>en-us</language>`,
    });
  }
}
