import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context: any) {
  const blog = await getCollection('blog');
  return rss({
    title: 'Fitness App Development Blog',
    description: 'Engineering insights for fitness application development.',
    site: context.site || 'https://createfitnessapp.com',
    items: blog.map((post: any) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
