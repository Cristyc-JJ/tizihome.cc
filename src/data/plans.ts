export interface BrandPlan {
  name: string;
  traffic: string;
  monthly: string;
  quarterlySemiannual: string;
  annual: string;
  oneTime: string;
  note: string;
}

export const BRAND_PLANS: Record<string, BrandPlan[]> = {
  bianyuanjiedian: [
    {
      name: '极界·标准月付',
      traffic: '120 GB / 月',
      monthly: '¥22（参考码 xk808 折后约 ¥17.6）',
      quarterlySemiannual: '以官方当前页面为准',
      annual: '以官方当前页面为准',
      oneTime: '—',
      note: '全线 IPLC 专线 · 1x 倍率 · 不限设备数',
    },
    {
      name: '长周期与按量流量档',
      traffic: '以官方当前页面为准',
      monthly: '—',
      quarterlySemiannual: '—',
      annual: '设有限时年付档（以官方当前页面为准）',
      oneTime: '设有不限时流量包（以官方当前页面为准）',
      note: '不同公开资料对年付与按量标价存在差异，以官方实时结算页为准',
    },
  ],
  jilianyun: [
    { name: '基础套餐', traffic: '100 GB / 月', monthly: '¥18', quarterlySemiannual: '以官方当前页面为准', annual: '¥172.8', oneTime: '—', note: '1x 倍率，优惠码 JLY888' },
    { name: '进阶套餐', traffic: '200 GB / 月', monthly: '¥32', quarterlySemiannual: '以官方当前页面为准', annual: '¥307.2', oneTime: '—', note: '日常办公与 4K 流媒体' },
    { name: '旗舰套餐', traffic: '500 GB / 月', monthly: '¥61', quarterlySemiannual: '以官方当前页面为准', annual: '¥585.6', oneTime: '—', note: '大流量档位' },
    { name: '尊享套餐', traffic: '1.0 TB / 月', monthly: '¥122', quarterlySemiannual: '以官方当前页面为准', annual: '¥1171.2', oneTime: '—', note: '重度多端共享' },
    { name: '限时年付体验', traffic: '60 GB / 月', monthly: '—', quarterlySemiannual: '—', annual: '¥96', oneTime: '—', note: '轻量年付体验档' },
    { name: '不限时套餐', traffic: '600 GB 不限时', monthly: '—', quarterlySemiannual: '—', annual: '—', oneTime: '¥399', note: '一次性按量包，不按月重置' },
  ],
  guangnianti: [
    { name: '入门版', traffic: '110 GB / 月', monthly: '¥18', quarterlySemiannual: '以官方当前页面为准', annual: '¥172.8', oneTime: '—', note: '1x 倍率，参考 8 折码 GNT80' },
    { name: '晋级版', traffic: '220 GB / 月', monthly: '¥34', quarterlySemiannual: '以官方当前页面为准', annual: '¥326.4', oneTime: '—', note: '多端主力日常' },
    { name: '专业版', traffic: '450 GB / 月', monthly: '¥68', quarterlySemiannual: '以官方当前页面为准', annual: '¥652.8', oneTime: '—', note: '高流量办公与影音' },
    { name: '至尊版', traffic: '900 GB / 月', monthly: '¥130', quarterlySemiannual: '以官方当前页面为准', annual: '¥1248', oneTime: '—', note: '重度多端流量档' },
    { name: '年付限时套餐', traffic: '50 GB / 月', monthly: '—', quarterlySemiannual: '—', annual: '¥89', oneTime: '—', note: '按购买日每 30 天重置' },
    { name: '独享私人专线', traffic: '500 GB / 月', monthly: '¥680', quarterlySemiannual: '—', annual: '—', oneTime: '—', note: '私人专线独享带宽' },
  ],
  sujie: [
    { name: '极速版', traffic: '150 GB / 月', monthly: '¥25', quarterlySemiannual: '季 ¥71 / 半年 ¥135', annual: '¥255', oneTime: '—', note: '参考码 sujie888，不限设备' },
    { name: '超速版', traffic: '300 GB / 月', monthly: '¥50', quarterlySemiannual: '季 ¥142 / 半年 ¥270', annual: '¥510', oneTime: '—', note: '适合 4K 影音与多端办公' },
    { name: '光速版', traffic: '600 GB / 月', monthly: '¥100', quarterlySemiannual: '季 ¥285 / 半年 ¥540', annual: '¥1020', oneTime: '—', note: '大流量高吞吐档' },
    { name: '跃迁版', traffic: '1200 GB / 月', monthly: '¥200', quarterlySemiannual: '季 ¥570 / 半年暂未公开', annual: '¥2040', oneTime: '—', note: '超大流量档位' },
  ],
  kuaili: [
    { name: '月猩小包', traffic: '50 GB / 月', monthly: '¥15', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '以官方当前页面为准', note: '低门槛入门档，参考码 kl888' },
    { name: '小狸基础版', traffic: '100 GB / 月', monthly: '¥22', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '日常办公与 AI 查询' },
    { name: '灵狸标准版', traffic: '250 GB / 月', monthly: '¥35', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '中大流量主力档' },
    { name: '夜狸强化版', traffic: '500 GB / 月', monthly: '¥95', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '高频高清影音档' },
  ],
  kexinyun: [
    { name: '月付小流量包', traffic: '60 GB / 月', monthly: '¥15', quarterlySemiannual: '—', annual: '¥96', oneTime: '—', note: '参考 8 折码 kxy80' },
    { name: '基础版', traffic: '150 GB / 月', monthly: '¥25', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '日常办公与 AI 访问' },
    { name: '标准版', traffic: '300 GB / 月', monthly: '¥50', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '中高流量主力档' },
    { name: '专业版', traffic: '600 GB / 月', monthly: '¥100', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '大流量专业档' },
  ],
  yunjiexian: [
    { name: 'IEPL 基础方案', traffic: '以官方当前页面为准', monthly: '¥22（7折参考 ¥15.40起）', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '参考 7 折码 yjx888' },
  ],
  dalaoyun: [
    { name: '多线 IEPL 起步档', traffic: '以官方当前页面为准', monthly: '¥23（7折参考 ¥16.10起）', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '参考 7 折码 dly88，支持多端共享' },
  ],
  huanqiuti: [
    { name: 'BGP+IEPL 入门档', traffic: '以官方当前页面为准', monthly: '¥22（7折参考 ¥15.40起）', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '参考 7 折码 HQ66' },
  ],
  shandianshu: [
    { name: 'IEPL 双入口主线档', traffic: '以官方当前页面为准', monthly: '¥22（7折参考 ¥15.40起）', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '参考 7 折码 sd88，双入口冗余' },
  ],
  liulianyun: [
    { name: 'IPLC/IEPL 组合档', traffic: '以官方当前页面为准', monthly: '¥24（7折参考 ¥16.80起）', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '参考 7 折码 ll88' },
  ],
  shenxingjiasu: [
    { name: 'IEPL 智能选路档', traffic: '以官方当前页面为准', monthly: '¥23（7折参考 ¥16.10起）', quarterlySemiannual: '以官方当前页面为准', annual: '以官方当前页面为准', oneTime: '—', note: '参考 7 折码 sx0077，移动端切换优化' },
  ],
};
