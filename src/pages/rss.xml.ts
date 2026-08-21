import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context: any) {
  const posts = await getCollection('posts');
  const devices = await getCollection('devices');

  const postItems = posts.map((post) => ({
    title: post.data.title,
    pubDate: new Date(post.data.date),
    description: post.data.summary,
    link: `/posts/${post.id.replace('.md', '')}`,
  }));

  const deviceItems = devices.map((device) => ({
    title: `${device.data.title} (${device.data.brand} ${device.data.model})`,
    pubDate: new Date('2025-02-01'),
    description: device.data.summary,
    link: `/devices/${device.id.replace('.md', '')}`,
  }));

  return rss({
    title: 'mostprivatephone.com — Hardened Smartphone Security Briefings',
    description: 'Evidence-led security benchmarks, GrapheneOS releases, and AOSP vulnerability analysis.',
    site: context.site || 'https://mostprivatephone.com',
    items: [...postItems, ...deviceItems],
    customData: `<language>en-us</language>`,
  });
}
