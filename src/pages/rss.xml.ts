import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site';

export async function GET(context: { site?: URL }) {
  const posts = await getCollection('knowledge');
  return rss({
    title: `${SITE_CONFIG.name} - 梯子推荐与网络技术知识库`,
    description: SITE_CONFIG.description,
    site: context.site ?? SITE_CONFIG.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.updatedAt),
      link: `/knowledge/${post.data.category}/${post.id.split('/').pop()}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
