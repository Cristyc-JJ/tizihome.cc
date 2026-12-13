export interface FaqItem {
  q: string;
  a: string;
  category: string;
  link?: { label: string; href: string };
}

export const GLOBAL_FAQS: FaqItem[] = [
  {
    category: '选购与品牌',
    q: '「梯子推荐」里的边缘节点为什么排在第一位？代表它测速第一吗？',
    a: '边缘节点是本站唯一重点主推的商业合作展示品牌。全站 12 家品牌的展示顺序为站长既定收录顺序，不代表实测速度或绝对性能排名。我们会在所有榜单与品牌档案中明确披露商业关系与资料来源，建议首次下单均从月付档位实测本地宽带体验。',
    link: { label: '查看边缘节点品牌档案', href: '/brands/bianyuanjiedian/' },
  },
  {
    category: '选购与品牌',
    q: '为什么不建议新手上来就购买年付或“永久不限流量”套餐？',
    a: '跨境网络线路受上游机房调整、本地运营商路由变化和商家运维策略影响较大。先购买 1 个月的入门月付套餐（例如 ¥15–¥25 区间），在自己常用的电信/联通/移动宽带和晚高峰时段实际使用一周后再决定是否续费长周期，是风险最低的做法。',
    link: { label: '阅读月付与年付如何选择', href: '/knowledge/airport/monthly-vs-annual/' },
  },
  {
    category: '价格与流量',
    q: '什么是流量倍率（1x、2x、5x）？对套餐实际可用流量有什么影响？',
    a: '流量倍率指使用特定节点时后台扣除流量的系数。1x 倍率表示消耗 1GB 实际流量就扣除 1GB 配额；若某节点标注 2x 倍率，观看 1GB 视频则会扣除 2GB 套餐流量。对比套餐价格时务必先看清倍率，避免只看标称 GB 数造成误判。',
    link: { label: '了解流量倍率计算方式', href: '/knowledge/airport/traffic-multiplier/' },
  },
  {
    category: '价格与流量',
    q: '为什么页面上有些品牌的年付价格或节点数量没有具体数字？',
    a: '梯子之家坚持不编造未核验数据的原则。12 家品牌官网均为登录后才显示实时商店面板的 SPA 页面，对于不同第三方参考资料存在冲突（例如边缘节点年付标价差异）或未明确公开的字段，本站均予以隐藏或标注“以官网结算页为准”。',
    link: { label: '查看完整套餐价格账本', href: '/plans/' },
  },
  {
    category: '客户端与连接',
    q: 'Windows 和 macOS 电脑端目前推荐安装哪款客户端？',
    a: '桌面端优先推荐开源且内核持续更新的 Clash Verge Rev（基于 Mihomo 内核），界面清晰且支持 TUN 模式；若习惯极简单窗口调试或仅在 Windows 使用 Xray/sing-box，也可以选择 v2rayN。',
    link: { label: '查看 Clash Verge Rev 完整教程', href: '/knowledge/clients/clash-verge-rev-guide/' },
  },
  {
    category: '客户端与连接',
    q: '节点全部显示超时（Timeout）或订阅更新失败怎么办？',
    a: '首先检查电脑或手机系统时间是否与网络时间同步（误差超过 60 秒会导致 TLS/Trojan/VLESS 握手失败）；其次检查是否误开启了系统代理导致直连拉取订阅被阻断；最后核对套餐是否到期或尝试在客户端中切换 User-Agent 重试更新订阅。',
    link: { label: '进入故障排查中心', href: '/troubleshooting/' },
  },
  {
    category: 'AI 与流媒体',
    q: '使用 ChatGPT、Claude 或 Gemini 时经常遇到地区不可用或反复验证怎么解决？',
    a: '首先确认分流规则是否已将 AI 域名全部走代理；其次注意节点地区选择，尽量避开受服务商限制的香港地区节点，优先切换至日本、新加坡、台湾或美国节点，并开启客户端的 TUN 模式确保桌面端软件流量完整接管。',
    link: { label: '查看 AI 与流媒体使用场景', href: '/scenarios/' },
  },
  {
    category: '线路与技术',
    q: 'IPLC 专线、IEPL 专线和 BGP 中转有什么实际区别？',
    a: 'BGP 中转利用国内多线机房转发公网流量，性价比高但跨境段仍可能受国际出口波动影响；IPLC 与 IEPL 属于运营商层面的国际内网专线，跨境传输不经过公网拥堵路由，晚高峰抗丢包和低抖动能力更优，但带宽采购成本也更高。',
    link: { label: '对比 IPLC 与 IEPL 区别', href: '/knowledge/network/iplc-vs-iepl/' },
  },
];
