import { getCollection } from 'astro:content';

export async function posts(includeDrafts = import.meta.env.DEV) {
  const entries = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const day = (date: Date) => date.toISOString().slice(0, 10);
export const url = (id: string) => '/blog/' + id + '/';
