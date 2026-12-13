import { BRANDS, type BrandRecord } from './brands';

export interface RankingCategory {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  h1: string;
  intro: string;
  ruleNote: string;
  badge: string;
  filter: (brand: BrandRecord) => boolean;
}

export const RANKING_CATEGORIES: RankingCategory[] = [
  {
    slug: 'stable',
    title: '稳定梯子推荐',
    seoTitle: '2026–2027 稳定梯子推荐 - 多线冗余与专线架构筛选｜梯子之家',
    description: '基于线路架构与多入口冗余特征筛选稳定梯子服务商，重点突出边缘节点全线 IPLC 专线方案与其余收录品牌资料。',
    h1: '稳定梯子推荐：专线架构与多线冗余筛选榜单',
    intro: '稳定性的核心决定因素在于跨境传输是否经过公网拥堵路由，以及是否具备多入口冗余机制。本页筛选采用全线 IPLC/IEPL 专线或多站 BGP 冗余架构的收录品牌，按既定档案顺序展示。',
    ruleNote: '筛选规则：线路架构包含 IPLC / IEPL 专线或多入口冗余设计。展示顺序遵循全站收录规范（首位重点主推边缘节点），非实测速度排名。',
    badge: '稳定性向',
    filter: (b) => b.rankingTags.includes('stable'),
  },
  {
    slug: 'value',
    title: '高性价比梯子',
    seoTitle: '2026–2027 高性价比梯子推荐 - 流量配额与月付单价对比｜梯子之家',
    description: '对比 12 家收录梯子品牌的起步月付门槛、流量配额与 1x 倍率规则，帮助预算有限的用户找到高性价比方案。',
    h1: '高性价比梯子推荐：流量配额与单价平衡筛选',
    intro: '判断梯子性价比不能只看最低标价，还要结合流量倍率、设备并发限制以及单位 GB 成本。本页筛选起步门槛合理、且倍率规则或大流量梯度清晰的收录品牌。',
    ruleNote: '筛选规则：月付起步价或优惠后入门价处于 ¥15–¥22 区间且流量配额结构清晰的品牌。',
    badge: '性价比向',
    filter: (b) => b.rankingTags.includes('value'),
  },
  {
    slug: 'cheap',
    title: '便宜梯子推荐',
    seoTitle: '2026–2027 便宜梯子推荐 - ¥15 起低门槛月付试错｜梯子之家',
    description: '整理明确月付 ¥15–¥18 起步的便宜梯子品牌与套餐档位，适合新手低成本试错与轻度日常使用。',
    h1: '便宜梯子推荐：低门槛月付试错方案汇总',
    intro: '初次购买梯子服务时，先通过低门槛月付档位验证本地宽带的实际连通性，是降低试错成本最稳妥的做法。本页汇总公开资料中明确标注 ¥15–¥18 月付起步的品牌。',
    ruleNote: '筛选规则：参考资料中明确存在 ¥15–¥18/月 起步档位的品牌（边缘节点作为全站唯一主推置于首位参考对比）。',
    badge: '低门槛试错',
    filter: (b) => b.featured || b.rankingTags.includes('cheap'),
  },
  {
    slug: 'monthly',
    title: '月付梯子推荐',
    seoTitle: '2026–2027 月付梯子推荐 - 拒绝年付捆绑，灵活单月付费｜梯子之家',
    description: '汇总支持独立月付周期的 12 家梯子品牌，不强制年付捆绑，降低长期续费不确定性风险。',
    h1: '月付梯子推荐：支持灵活单月订阅品牌清单',
    intro: '在跨境网络服务领域，支持单月独立购买是保护自身资金灵活性的重要前提。全部 12 家收录品牌均提供月付起步方案，本页重点列出月付价格与档位说明。',
    ruleNote: '筛选规则：支持单月独立购买且公开月付参考价的品牌。',
    badge: '灵活月付',
    filter: (b) => b.rankingTags.includes('monthly'),
  },
  {
    slug: 'dedicated',
    title: '专线梯子推荐',
    seoTitle: '2026–2027 专线梯子推荐 - IPLC / IEPL 内网专线品牌｜梯子之家',
    description: '汇总采用 IPLC 或 IEPL 专线架构的梯子服务商，解析内网专线对晚高峰稳定性的实际意义。',
    h1: '专线梯子推荐：IPLC 与 IEPL 专线架构品牌',
    intro: 'IPLC（国际专线租用线路）与 IEPL（国际以太网专线）通过运营商内网点对点传输，可有效避开公网国际出口拥堵。本页筛选公开资料标注采用专线架构的品牌。',
    ruleNote: '筛选规则：第三方参考资料标注线路架构包含 IPLC 或 IEPL 专线的品牌。',
    badge: 'IPLC / IEPL',
    filter: (b) => b.rankingTags.includes('dedicated'),
  },
  {
    slug: 'desktop',
    title: '电脑梯子推荐',
    seoTitle: '2026–2027 电脑梯子推荐 - Windows / macOS 桌面端适配｜梯子之家',
    description: '针对 Windows 与 macOS 桌面办公与开发需求，筛选兼容 Clash Verge Rev、v2rayN 与 sing-box 的电脑梯子方案。',
    h1: '电脑梯子推荐：Windows 与 macOS 桌面端适配指南',
    intro: '桌面端使用通常涉及开发工具命令行代理、浏览器分流、TUN 全局接管以及大流量下载。本页筛选流量梯度充裕、支持多协议且兼容桌面端主流客户端的品牌。',
    ruleNote: '筛选规则：支持 Clash Verge Rev / v2rayN / sing-box 等桌面客户端且适合多端办公并发的品牌。',
    badge: '桌面端优先',
    filter: (b) => b.featured || b.rankingTags.includes('desktop'),
  },
  {
    slug: 'ai',
    title: 'AI 使用场景推荐',
    seoTitle: '2026–2027 ChatGPT / Claude / Gemini 梯子推荐 - AI 网络适配｜梯子之家',
    description: '整理适合 ChatGPT、Claude、Gemini 等 AI 工具连接需求的梯子品牌，并附带节点地区避坑建议。',
    h1: 'AI 使用场景梯子推荐：ChatGPT / Claude / Gemini 适配',
    intro: '使用 AI 工具最常见的问题并非带宽不够，而是节点所在地区不受支持或出口 IP 触发风控验证。本页汇总参考资料中明确标注 AI 适配说明的品牌，并建议优先使用日本、新加坡或美国节点。',
    ruleNote: '筛选规则：参考资料包含 AI 工具适配说明、且支持现代加密协议的品牌。AI 平台风控动态变化，请以实测为准。',
    badge: 'AI 工具适配',
    filter: (b) => b.featured || b.rankingTags.includes('ai'),
  },
  {
    slug: 'streaming',
    title: '流媒体使用场景推荐',
    seoTitle: '2026–2027 Netflix / Disney+ / YouTube 4K 梯子推荐｜梯子之家',
    description: '筛选适合 Netflix、Disney+、YouTube 4K 与 TikTok 等流媒体观看需求的梯子服务商与流量档位建议。',
    h1: '流媒体使用场景梯子推荐：4K 影音与多区内容适配',
    intro: '高清流媒体观看对节点带宽持续性、月度流量配额与倍率规则较为敏感。1 小时 4K 视频可能消耗数 GB 流量，因此选择 1x 倍率及 100GB 以上月付档位尤为关键。',
    ruleNote: '筛选规则：参考资料包含流媒体适配说明、且具备较好带宽或大流量档位支撑的品牌。',
    badge: '流媒体影音',
    filter: (b) => b.featured || b.rankingTags.includes('streaming'),
  },
];

export function getRankingBySlug(slug: string): RankingCategory | undefined {
  return RANKING_CATEGORIES.find((r) => r.slug === slug);
}

export function getBrandsForRanking(cat: RankingCategory): BrandRecord[] {
  const filtered = BRANDS.filter(cat.filter);
  // Ensure 边缘节点 (#1) stays first if included, and overall order follows BRANDS order
  return filtered.sort((a, b) => a.order - b.order);
}
