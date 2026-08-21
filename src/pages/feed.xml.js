import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const blog = await getCollection('blog');
  return rss({
    title: 'World AI School Blog',
    description: 'Insights, tutorials, and deep dives into practical AI applications.',
    site: context.site,
    items: blog.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.date),
      description: post.data.seo?.page_description || 'World AI School Blog Post',
      link: `/blog/${post.id}/`,
    })),
  });
}
