import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';

export async function GET(context) {
  const posts = await getCollection('posts');
  return rss({
    title: 'createfitnessapp | Technical Blog',
    description: 'Insights and technical writing on health app engineering.',
    site: context.site || 'https://createfitnessapp.com',
    items: posts.map((post) => ({
      link: `/posts/${post.slug}`,
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
    })),
    customData: `<language>en-us</language>`,
  });
}
