import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const KNOWLEDGE_CATEGORIES = [
  {
    slug: 'selection',
    name: '梯子推荐与选购',
    description: '从零建立梯子选购框架：新手避坑、稳定性判断、低价与高端差异及桌面/移动端对比。',
  },
  {
    slug: 'airport',
    name: '机场与套餐知识',
    description: '解析机场定义、与传统 VPN 的差异、月付与年付取舍、流量倍率及每 GB 实际成本核算。',
  },
  {
    slug: 'network',
    name: '线路与协议',
    description: '深入理解 IPLC、IEPL、BGP 中转、CN2 GIA、直连/中转/专线差异以及晚高峰延迟丢包成因。',
  },
  {
    slug: 'clients',
    name: '客户端教程',
    description: '覆盖 Clash Verge Rev、Mihomo 内核、Shadowrocket 小火箭、v2rayN、sing-box 与 Surge/QX。',
  },
  {
    slug: 'ai-streaming',
    name: 'AI 与流媒体',
    description: '针对 ChatGPT、Claude、Gemini、Netflix、YouTube 4K 与 TikTok 的网络连接与地区分流实战。',
  },
  {
    slug: 'troubleshooting',
    name: '故障诊断',
    description: '系统化解决节点全部超时、订阅更新失败、连上无网、DNS 异常、TUN 模式故障与速度慢问题。',
  },
] as const;

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.enum(['selection', 'airport', 'network', 'clients', 'ai-streaming', 'troubleshooting']),
    directAnswer: z.string(),
    updatedAt: z.string(),
    tags: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    relatedLinks: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { knowledge };
