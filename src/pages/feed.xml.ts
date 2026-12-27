import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts, url } from '../lib/posts';

export async function GET({ site }: APIContext) {
  return rss({
    title: 'Mengchen Ma',
    description: 'Research notes on embodied AI, reinforcement learning and robotics.',
    site: site!,
    items: (await posts(false)).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      categories: data.tags,
      link: url(id)
    }))
  });
}
