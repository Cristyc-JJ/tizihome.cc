export const SITE_CONFIG = {
  name: '梯子之家',
  tagline: '梯子评测库',
  subTagline: '2026–2027 梯子推荐与品牌档案中心',
  domain: 'tizihome.cc',
  url: 'https://tizihome.cc',
  locale: 'zh-CN',
  updatedAt: '2026-12-13',
  // 生产构建默认允许索引；如需临时屏蔽可设置 SITE_INDEXABLE=false
  indexable: process.env.SITE_INDEXABLE !== 'false',
  description:
    '梯子之家整理梯子推荐、机场品牌资料、套餐价格、线路架构与客户端教程，帮助用户了解不同网络服务的特点，从稳定性、预算和实际使用场景出发，选择适合自己的方案。',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '梯子推荐', href: '/tizi-recommend/' },
  {
    label: '梯子排行榜',
    href: '/ranking/',
    children: [
      { label: '综合排行榜总览', href: '/ranking/', desc: '12 家收录品牌与 8 大场景入口' },
      { label: '稳定梯子推荐', href: '/ranking/stable/', desc: '多线冗余与专线架构筛选' },
      { label: '高性价比梯子', href: '/ranking/value/', desc: '平衡流量配额与月付门槛' },
      { label: '便宜梯子推荐', href: '/ranking/cheap/', desc: '低门槛月付试错档位' },
      { label: '月付梯子推荐', href: '/ranking/monthly/', desc: '支持灵活单月付费' },
      { label: '专线梯子推荐', href: '/ranking/dedicated/', desc: 'IPLC / IEPL 内网专线' },
      { label: '电脑梯子推荐', href: '/ranking/desktop/', desc: '适配 Clash Verge Rev / v2rayN' },
      { label: 'AI 使用场景', href: '/ranking/ai/', desc: 'ChatGPT / Claude / Gemini 适配' },
      { label: '流媒体使用场景', href: '/ranking/streaming/', desc: 'Netflix / Disney+ / YouTube 4K' },
    ],
  },
  { label: '品牌档案', href: '/brands/' },
  { label: '套餐价格', href: '/plans/' },
  {
    label: 'Clash/客户端',
    href: '/clients/',
    children: [
      { label: '全部客户端中心', href: '/clients/', desc: '9 款全平台代理工具总览' },
      { label: 'Clash Verge Rev', href: '/knowledge/clients/clash-verge-rev-guide/', desc: 'Win / Mac / Linux 桌面主力' },
      { label: 'Shadowrocket 小火箭', href: '/knowledge/clients/shadowrocket-guide/', desc: 'iOS / iPadOS 必备客户端' },
      { label: 'sing-box 通用内核', href: '/knowledge/clients/sing-box-guide/', desc: 'VLESS / Hysteria2 现代内核' },
      { label: 'v2rayN 使用指南', href: '/knowledge/clients/v2rayn-guide/', desc: 'Windows 轻量多内核工具' },
      { label: 'Mihomo 内核说明', href: '/knowledge/clients/mihomo-core-guide/', desc: '规则集与 DNS 分流原理' },
    ],
  },
  { label: '线路知识', href: '/lines/' },
  { label: '使用场景', href: '/scenarios/' },
  { label: '知识库', href: '/knowledge/' },
  {
    label: '教程与排障',
    href: '/troubleshooting/',
    children: [
      { label: '故障排查中心', href: '/troubleshooting/', desc: '超时、订阅失败与 DNS 自救' },
      { label: 'FAQ 常见问题', href: '/faq/', desc: '选购、倍率与连接高频问答' },
      { label: '关于梯子之家', href: '/about/', desc: '资料核验原则与站点说明' },
    ],
  },
];
