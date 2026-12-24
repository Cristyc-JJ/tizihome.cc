import { getBrandLogo } from './brand-logos';
import { BRAND_PLANS, type BrandPlan } from './plans';
import { BRAND_SOURCES } from './brand-sources';

export type { BrandPlan };

export interface BrandRecord {
  order: number;
  slug: string;
  name: string;
  alias?: string;
  logoPath: string;
  logoAlt: string;
  accentColor: string;
  heroTint: string;
  featured: boolean;
  registerUrl: string;
  registerUrls?: string[];
  httpWarning?: string;
  positioning: string;
  summary: string;
  lineArchitecture: string;
  lineTags: string[];
  protocols: string[];
  regions: string;
  startingMonthly: string;
  trafficSpec: string;
  discountCode?: string;
  discountNote?: string;
  multiplier: string;
  deviceLimit: string;
  supportedClients: string[];
  aiSupport: string;
  streamingSupport: string;
  pros: string[];
  cautions: string[];
  targetAudience: string;
  purchaseNotes: string;
  plans: BrandPlan[];
  reviewParagraphs: string[];
  rankingTags: string[];
  dataSource: string;
  verifiedDate: string;
  unverifiedNotes: string;
}

interface RawBrandSeed {
  order: number;
  slug: string;
  name: string;
  alias?: string;
  accentColor: string;
  heroTint: string;
  featured: boolean;
  registerUrl: string;
  registerUrls?: string[];
  httpWarning?: string;
  positioning: string;
  summary: string;
  lineArchitecture: string;
  lineTags: string[];
  protocols: string[];
  regions: string;
  startingMonthly: string;
  trafficSpec: string;
  discountCode?: string;
  discountNote?: string;
  multiplier: string;
  deviceLimit: string;
  supportedClients: string[];
  aiSupport: string;
  streamingSupport: string;
  pros: string[];
  cautions: string[];
  targetAudience: string;
  purchaseNotes: string;
  reviewParagraphs: string[];
  rankingTags: string[];
}

const RAW_BRANDS: RawBrandSeed[] = [
  {
    order: 1,
    slug: 'bianyuanjiedian',
    name: '边缘节点',
    alias: 'EdgeNova',
    accentColor: '#d97706',
    heroTint: 'rgba(120, 53, 15, 0.55)',
    featured: true,
    registerUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    positioning: '全站重点推荐 · 全线 IPLC 专线与 1x 倍率架构',
    summary:
      '边缘节点（EdgeNova）采用全线 IPLC 专线架构与统一 1x 流量倍率，不限同时在线设备数，兼顾桌面端、移动端多设备并发以及 AI 工具与高清流媒体日常使用。',
    lineArchitecture: '全线 IPLC 专线',
    lineTags: ['IPLC专线', '1x倍率', '不限设备'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    regions: '中国香港、日本、新加坡、美国等主流地区（具体节点列表以官方当前面板为准）',
    startingMonthly: '¥22/月起',
    trafficSpec: '120 GB / 月（标准月付）',
    discountCode: 'xk808',
    discountNote: '参考优惠码 xk808（折后约 ¥17.6/月起，以官方结算页为准）',
    multiplier: '1x（全节点统一倍率）',
    deviceLimit: '不限同时在线设备数（Win / Mac / iOS / Android）',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box', 'Surge', 'Quantumult X'],
    aiSupport: '支持主流 AI 服务连接，使用 ChatGPT 时建议优先选用日本、新加坡或美国节点，避开香港节点。',
    streamingSupport: '支持 Netflix、Disney+ 与 YouTube 4K 日常观看需求。',
    pros: [
      '全线 IPLC 专线架构且统一 1x 流量倍率，120GB 月付标称额度与实际可用额度一致。',
      '不限同时在线设备数，适合个人多终端或家庭日常共同使用。',
      '兼容 V2Ray、Trojan 与 Shadowsocks，主流客户端一键导入即可使用。',
    ],
    cautions: [
      '暂未提供免费试用，首次使用建议从单月付档位实测本地宽带表现。',
      '年付与不限时套餐具体金额请以官方实时结算页公示为准。',
      'AI 平台风控策略动态调整，建议避开受限地区节点。',
    ],
    targetAudience: '需要主力稳定专线、多设备同时在线、注重 1x 倍率透明计费的桌面与移动端用户。',
    purchaseNotes: '注册后先以极界·标准月付（120GB/¥22）验证本地宽带晚高峰连通性，结算时可核验优惠码 xk808。',
    reviewParagraphs: [
      '边缘节点（EdgeNova）作为梯子之家全站唯一重点推荐品牌，在专线架构清晰度、1x 计费透明度与全平台客户端兼容性方面具备代表性。其核心特点在于将全线 IPLC 专线与 1x 倍率结合，避免部分服务商“低价入门但热门节点 2x–5x 扣流”的隐性成本。',
      '对于同时拥有笔记本电脑、手机和平板的多端用户，不限同时在线设备数能减少切换设备时的掉线与踢出问题。协议层面支持 Shadowsocks、Trojan 与 V2Ray，无论 Clash Verge Rev、v2rayN 还是 iOS 端的 Shadowrocket 都可直接导入订阅使用。',
      '由于暂无免费试用，初次使用建议先购买单月付档位测试本地电信/联通/移动宽带在晚间的实际表现，确认契合自身使用习惯后再决定后续续费周期。',
    ],
    rankingTags: ['stable', 'value', 'monthly', 'dedicated', 'desktop', 'ai', 'streaming'],
  },
  {
    order: 2,
    slug: 'jilianyun',
    name: '极连云',
    alias: 'JiLianYun',
    accentColor: '#0284c7',
    heroTint: 'rgba(12, 74, 110, 0.55)',
    featured: false,
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    positioning: '全 IPLC 专线 + 多站 BGP 中转 · 100GB–1TB 全梯度',
    summary:
      '极连云采用全 IPLC 专线结合多站 BGP 中转架构，全节点 1x 倍率且不限同时在线客户端数量，套餐梯度涵盖 100GB/月 至 1TB/月 及 600GB 不限时流量包。',
    lineArchitecture: '全 IPLC 专线 + 多站 BGP 中转',
    lineTags: ['IPLC专线', 'BGP中转', '大流量'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    regions: '中国香港、台湾、日本、新加坡、美国等主流地区',
    startingMonthly: '¥18/月起',
    trafficSpec: '100 GB – 1.0 TB / 月（另有 600 GB 不限时）',
    discountCode: 'JLY888',
    discountNote: '参考优惠码 JLY888（以官方结算页为准）',
    multiplier: '1x',
    deviceLimit: '不限同时使用客户端数量',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box', 'Surge'],
    aiSupport: '支持 ChatGPT 与主流 AI 平台访问（建议选用日/新/美节点）。',
    streamingSupport: '支持 TikTok 与主流流媒体日常观看。',
    pros: [
      '套餐档位跨度完整（100GB 到 1TB 月付，另有 600GB 不限时可选）。',
      '起步月付 ¥18/100GB 门槛较低，1x 倍率配合不限设备数使用灵活。',
    ],
    cautions: [
      '官方公示暂不提供退款服务，且部分特殊网络省份建议先测后用。',
      '无免费试用，初次购买建议先选 ¥18 基础月付验证连通性。',
    ],
    targetAudience: '月度流量消耗较大（200GB–1TB）、或需要 600GB 不限时按量备用包的重度用户。',
    purchaseNotes: '因不提供退款服务，首次务必选择 ¥18 基础月付测试本地宽带后再升级大流量或年付档位。',
    reviewParagraphs: [
      '极连云的优势在于完整的阶梯定价与大流量供给。对于每月需要 200GB 至 1TB 流量的影音或开发用户，其高阶月付档位的单位流量成本具有明显竞争力，且全线维持 1x 倍率。',
      '架构上采用多站 BGP 中转配合全 IPLC 专线，既照顾了三网接入入口的兼容性，也减少了跨境公网拥堵。600GB/¥399 的不限时大包也适合低频刚需用户长期备用。',
    ],
    rankingTags: ['stable', 'value', 'cheap', 'monthly', 'dedicated', 'desktop', 'streaming'],
  },
  {
    order: 3,
    slug: 'guangnianti',
    name: '光年梯',
    alias: 'Lightyear',
    accentColor: '#0d9488',
    heroTint: 'rgba(17, 94, 89, 0.55)',
    featured: false,
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
    positioning: '全程 IPLC 物理专线 · VLESS / Hysteria2 现代协议',
    summary:
      '光年梯主打全程 IPLC 物理专线，原生支持 VLESS、Trojan 与 Hysteria2 协议，统一 1x 倍率且不限设备数，另提供独享私人专线升级选项。',
    lineArchitecture: '全程 IPLC 物理专线（可选独享专线）',
    lineTags: ['IPLC专线', 'VLESS', 'Hysteria2'],
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    regions: '主流亚太与欧美地区（以官方节点列表为准）',
    startingMonthly: '¥18/月起',
    trafficSpec: '110 GB – 900 GB / 月',
    discountCode: 'GNT80',
    discountNote: '参考 8 折码 GNT80（以官方结算页为准）',
    multiplier: '1x',
    deviceLimit: '不限同时在线客户端数量',
    supportedClients: ['Clash Verge Rev', 'sing-box', 'Shadowrocket', 'v2rayN', 'Surge'],
    aiSupport: '支持 ChatGPT 等主流 AI 平台连接。',
    streamingSupport: '支持 TikTok 与常规高清流媒体。',
    pros: [
      '原生支持 VLESS 与 Hysteria2 新一代协议，与 Mihomo、sing-box 内核高度契合。',
      '入门版 ¥18/月即享 110GB 流量，支持 1x 倍率与不限设备。',
      '提供 ¥680/月 独享私人专线选项，满足高阶定制需求。',
    ],
    cautions: [
      '暂未提供一次性不限时流量包，且不提供退款服务。',
      '老旧仅支持 SSR 的客户端无法使用 VLESS/Hysteria2，需升级至现代客户端。',
    ],
    targetAudience: '偏好 Mihomo / sing-box 现代客户端、看重 Hysteria2 弱网吞吐表现的用户。',
    purchaseNotes: '结账时可核验 8 折码 GNT80；请确保设备已安装 Clash Verge Rev、sing-box 或新版小火箭。',
    reviewParagraphs: [
      '光年梯在协议栈上全面引入了 VLESS 与 Hysteria2。在移动网络或弱网环境下，Hysteria2 基于 QUIC 的拥塞控制特性有助于改善吞吐流畅度，尤其适合搭配 Clash Verge Rev 或 sing-box 使用。',
      '定价方面，¥18/月（110GB）的入门档位结合参考 8 折码 GNT80 具备良好的试错门槛，且全节点保持 1x 倍率。',
    ],
    rankingTags: ['stable', 'value', 'monthly', 'dedicated', 'desktop', 'ai'],
  },
  {
    order: 4,
    slug: 'sujie',
    name: '速界',
    alias: 'SpeedWorld',
    accentColor: '#2563eb',
    heroTint: 'rgba(30, 58, 138, 0.55)',
    featured: false,
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    positioning: 'IEPL 企业级专线 · 月/季/半年/年四周期透明公开',
    summary:
      '速界采用 IEPL 企业级专线架构，面向低丢包跨服游戏、主机（PS/Xbox）与多端办公场景，月/季/半年/年付四周期定价完整公开。',
    lineArchitecture: 'IEPL 企业级专线',
    lineTags: ['IEPL专线', '主机加速', '四周期公开'],
    protocols: ['V2Ray', 'Trojan'],
    regions: '主流亚太与欧美地区（以官方节点列表为准）',
    startingMonthly: '¥25/月起',
    trafficSpec: '150 GB – 1200 GB / 月',
    discountCode: 'sujie888',
    discountNote: '参考优惠码 sujie888（以官方结算页为准）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '不限设备数（支持 Win / Mac / PS / Xbox）',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'OpenClash'],
    aiSupport: '支持主流地区节点访问 ChatGPT 与 Claude。',
    streamingSupport: '适合 4K 高清流媒体与多端并发。',
    pros: [
      '月付、季付、半年付、年付四周期价格公开透明，最高提供 1200GB/月 档位。',
      'IEPL 企业级专线针对游戏低丢包与主机加速场景优化，不限设备数。',
    ],
    cautions: [
      '暂未公开一次性不限时流量包，部分节点倍率需在官方节点列表确认。',
    ],
    targetAudience: '有主机（PS/Xbox）或 OpenWrt 软路由联机需求、偏好季付/半年付平滑续费的用户。',
    purchaseNotes: '建议先购极速版月付（150GB/¥25）实测游戏与办公丢包情况，再按季或半年续费。',
    reviewParagraphs: [
      '速界侧重于跨服游戏、主机联机与多端高带宽传输场景，采用 IEPL 企业级专线降低公网路由抖动。150GB 起步配额对桌面办公与影音用户也较为充裕。',
      '与多数仅公开月/年两档的服务商不同，速界完整公开了季付、半年付价格梯度，方便用户在月付验证满意后灵活选择中期周期。',
    ],
    rankingTags: ['stable', 'dedicated', 'desktop', 'streaming'],
  },
  {
    order: 5,
    slug: 'kuaili',
    name: '快狸',
    alias: 'KuaiLi',
    accentColor: '#0891b2',
    heroTint: 'rgba(22, 78, 99, 0.55)',
    featured: false,
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    positioning: 'BGP 三网优化中转 + 专线备份 · ¥15/月低门槛入门',
    summary:
      '快狸主打新手友好与低门槛月付试错，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月（50GB）起至 500GB/月的多档月付套餐。',
    lineArchitecture: 'BGP 三网优化中转 + 专线备份',
    lineTags: ['BGP中转', '低门槛月付', '新手友好'],
    protocols: ['V2Ray', 'Shadowsocks'],
    regions: '香港、日本、新加坡、美国等主流地区',
    startingMonthly: '¥15/月起',
    trafficSpec: '50 GB – 500 GB / 月',
    discountCode: 'kl888',
    discountNote: '参考优惠码 kl888（以官方结算页为准）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '不限同时在线设备数',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持美/日/新节点接入 ChatGPT 与 Claude。',
    streamingSupport: '满足常规高清影音播放需求。',
    pros: [
      '¥15/月（50GB）起步门槛极低，250GB 标准版 ¥35/月 性价比突出。',
      '不限同时在线设备数，BGP 三网优化对电信/联通/移动适配均衡。',
    ],
    cautions: [
      '季付、年付及不限时流量包具体售价需在官方商店页实时核对。',
    ],
    targetAudience: '首次接触代理订阅的新手用户、轻度查资料与预算敏感型人群。',
    purchaseNotes: '新手可直接以 ¥15 月猩小包测试导入与日常使用流程，结算可核验优惠码 kl888。',
    reviewParagraphs: [
      '对于首次使用梯子服务、只想以十余元成本验证订阅流程的用户而言，快狸提供了友好的入门方案。¥15/月 50GB 的“月猩小包”足以支撑日常网页查阅与文本类 AI 对话。',
      '当流量需求增加时，可平滑升级至 ¥35/月 250GB 的灵狸标准版，单位流量成本显著降低。',
    ],
    rankingTags: ['value', 'cheap', 'monthly', 'ai'],
  },
  {
    order: 6,
    slug: 'kexinyun',
    name: '可信云',
    alias: 'Kosing Cloud',
    accentColor: '#0369a1',
    heroTint: 'rgba(12, 74, 110, 0.55)',
    featured: false,
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    positioning: '隐私优先 IEPL 专线 · VLESS / Trojan 现代协议',
    summary:
      '可信云定位隐私优先的 IEPL 专线服务，全面采用 VLESS 与 Trojan 现代加密协议，提供 ¥15/月（60GB）小流量包及 ¥96/年轻量年付档。',
    lineArchitecture: 'IEPL 专线',
    lineTags: ['IEPL专线', 'VLESS', '隐私向'],
    protocols: ['VLESS', 'Trojan'],
    regions: '主流美/日/新/港地区（以官方节点列表为准）',
    startingMonthly: '¥15/月起',
    trafficSpec: '60 GB – 600 GB / 月',
    discountCode: 'kxy80',
    discountNote: '参考 8 折码 kxy80（以官方结算页为准）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '全平台支持（具体并发数以官方当前页面为准）',
    supportedClients: ['Clash Verge Rev', 'sing-box', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持常见美/日/新节点访问主流 AI 工具。',
    streamingSupport: '满足日常流媒体播放需求（具体解锁以官方为准）。',
    pros: [
      '采用 VLESS / Trojan 现代加密协议，强调无日志与隐私保护策略。',
      'IEPL 专线明确月付 ¥15 起步，另有 ¥96/年小流量包可选。',
    ],
    cautions: [
      '同时在线设备并发数与高阶档位年付价格暂未核实，需在官方结算页确认。',
    ],
    targetAudience: '注重加密协议现代性（VLESS/Trojan）与轻中度流量的个人用户。',
    purchaseNotes: '下单时可核验 8 折码 kxy80，优先月付测试本地宽带兼容性。',
    reviewParagraphs: [
      '可信云在协议选型上舍弃了老旧协议，全面采用 VLESS 与 Trojan 搭配 IEPL 专线，兼顾传输效率与现代客户端的抗探测要求。',
      '¥15/月（60GB）与 ¥25/月（150GB）覆盖了轻中度个人用户的核心区间，搭配参考 8 折码 kxy80 试错成本较低。',
    ],
    rankingTags: ['cheap', 'monthly', 'dedicated', 'ai'],
  },
  {
    order: 7,
    slug: 'yunjiexian',
    name: '云界线',
    alias: 'YunJieXian',
    accentColor: '#4f46e5',
    heroTint: 'rgba(49, 46, 129, 0.55)',
    featured: false,
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    positioning: 'IEPL 基础专线 · 7 折码 ¥15.40/月起 · 轻量与备用',
    summary:
      '云界线主打 IEPL 基础专线方案，月付原价 ¥22 起（参考 7 折码 yjx888 后约 ¥15.40/月起），适合轻量日常访问或第二条备用线路。',
    lineArchitecture: 'IEPL 基础专线',
    lineTags: ['IEPL专线', '备用推荐', 'Shadowsocks'],
    protocols: ['Shadowsocks', 'Trojan'],
    regions: '主流亚太与欧美地区（以官方节点列表为准）',
    startingMonthly: '¥22/月起',
    trafficSpec: '以官方当前页面为准',
    discountCode: 'yjx888',
    discountNote: '参考 7 折码 yjx888（折后约 ¥15.40/月起）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '以官方当前页面为准',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Surge'],
    aiSupport: '支持美/日/新节点访问主流 AI 工具。',
    streamingSupport: '适合轻量日常浏览与常规视频播放。',
    pros: [
      '7 折参考优惠码力度较大，折后约 ¥15.40 即可接入 IEPL 基础专线。',
      'Shadowsocks / Trojan 协议几乎兼容所有桌面与移动端客户端。',
    ],
    cautions: [
      '各档位精确月度流量配额与长周期价格暂未公开，需登录官方商店页查看。',
    ],
    targetAudience: '寻找低成本 IEPL 备用线路或轻量日常浏览的用户。',
    purchaseNotes: '注册登录后核对当期套餐流量配额，结算可输入 yjx888 验证折扣。',
    reviewParagraphs: [
      '在双线容灾场景中，许多用户习惯在主力专线之外保留一条不同上游的 IEPL 线路作为备用。云界线搭配 7 折码 yjx888 后的起步成本落在 ¥15 元区间，适合作为补充选择。',
    ],
    rankingTags: ['value', 'monthly', 'dedicated'],
  },
  {
    order: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    alias: 'DaLaoYun',
    accentColor: '#1d4ed8',
    heroTint: 'rgba(30, 64, 175, 0.55)',
    featured: false,
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    positioning: '多线 IEPL 专线 + 多地 BGP 节点 · 多端家庭共享',
    summary:
      '大佬云采用多线 IEPL 专线与多地 BGP 节点融合架构，支持多终端同时在线共享，月付原价 ¥23 起（参考 7 折码 dly88 约 ¥16.10/月起）。',
    lineArchitecture: '多线 IEPL 专线 + 多地 BGP 节点',
    lineTags: ['IEPL专线', '多地BGP', '多端共享'],
    protocols: ['Shadowsocks', 'Trojan'],
    regions: '多地区主流节点覆盖（以官方节点列表为准）',
    startingMonthly: '¥23/月起',
    trafficSpec: '以官方当前页面为准',
    discountCode: 'dly88',
    discountNote: '参考 7 折码 dly88（折后约 ¥16.10/月起）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '支持家庭多终端同时在线',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Quantumult X'],
    aiSupport: '适合 AI 工具与多终端并发使用。',
    streamingSupport: '适合日常高清流媒体与多设备共享。',
    pros: [
      '多线 IEPL 与多地 BGP 入口结合，兼顾不同地区宽带的接入稳定性。',
      '支持多终端同时在线，搭配 7 折参考码 dly88 起步门槛适中。',
    ],
    cautions: [
      '各档位精确月流量配额与长周期价格暂未核实，需以官方商店页为准。',
    ],
    targetAudience: '家庭多设备同时在线、日常 AI 查询与高清流媒体复合场景用户。',
    purchaseNotes: '首次使用时建议选择起步月付配合优惠码 dly88 实测本地晚高峰。',
    reviewParagraphs: [
      '大佬云在架构上结合了多线 IEPL 与多地 BGP 入口，面对家庭多设备并发、日常 AI 工具调用与高清流媒体观看等复合需求具有较好适配度。',
    ],
    rankingTags: ['stable', 'monthly', 'dedicated', 'desktop'],
  },
  {
    order: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    alias: 'HuanQiuTi',
    accentColor: '#0e7490',
    heroTint: 'rgba(21, 94, 117, 0.55)',
    featured: false,
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    positioning: 'BGP 中转 + IEPL 专线 · 轻办公与新手入门',
    summary:
      '环球梯采用 BGP 中转搭配 IEPL 专线架构，聚焦主流热门地区节点，配置简单上手快，月付原价 ¥22 起（参考 7 折码 HQ66 约 ¥15.40/月起）。',
    lineArchitecture: 'BGP 中转 + IEPL 专线',
    lineTags: ['BGP中转', 'IEPL专线', '轻办公'],
    protocols: ['Shadowsocks', 'Trojan'],
    regions: '香港、日本、新加坡、美国等热门地区',
    startingMonthly: '¥22/月起',
    trafficSpec: '以官方当前页面为准',
    discountCode: 'HQ66',
    discountNote: '参考 7 折码 HQ66（折后约 ¥15.40/月起）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '全平台客户端支持（具体并发以官方当前页面为准）',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持轻办公与常规 AI 查询。',
    streamingSupport: '满足主流热门地区日常网页与视频访问。',
    pros: [
      '聚焦高频热门地区节点，订阅导入与分流规则配置简单。',
      '配合 7 折参考码 HQ66 后，月付入门成本控制良好。',
    ],
    cautions: [
      '小众冷门国家节点覆盖相对较少，具体流量配额以官方当前页面为准。',
    ],
    targetAudience: '以港/日/新/美等主流地区为主的轻办公与入门级用户。',
    purchaseNotes: '购买前确认所需地区是否在列，结账可核验 7 折码 HQ66。',
    reviewParagraphs: [
      '环球梯针对日常轻办公与网页查阅场景进行了精简聚焦，保留港、日、新、美等核心热门地区，降低了新手在大量节点中反复挑选的成本。',
    ],
    rankingTags: ['value', 'monthly'],
  },
  {
    order: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    alias: 'ShanDianShu',
    accentColor: '#0284c7',
    heroTint: 'rgba(7, 89, 133, 0.55)',
    featured: false,
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    positioning: 'IEPL 双入口冗余专线 · 降低单点故障风险',
    summary:
      '闪电鼠主打 IEPL 双入口冗余专线架构，降低单入口波动对日常办公与流媒体观看的影响，月付原价 ¥22 起（参考 7 折码 sd88 约 ¥15.40/月起）。',
    lineArchitecture: 'IEPL 双入口冗余专线',
    lineTags: ['IEPL专线', '双入口冗余', '抗故障'],
    protocols: ['Shadowsocks', 'Trojan'],
    regions: '主流亚太与欧美地区（以官方节点列表为准）',
    startingMonthly: '¥22/月起',
    trafficSpec: '以官方当前页面为准',
    discountCode: 'sd88',
    discountNote: '参考 7 折码 sd88（折后约 ¥15.40/月起）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '全平台客户端支持（具体并发以官方当前页面为准）',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Stash'],
    aiSupport: '支持日常办公与主流 AI 工具连接。',
    streamingSupport: '支持 4K 高清流媒体观看。',
    pros: [
      'IEPL 双入口冗余设计有助于降低单入口维护或波动造成的断连风险。',
      '配合 7 折参考码 sd88 折后约 ¥15.40/月起，价格门槛合理。',
    ],
    cautions: [
      '各档位流量明细与长周期折扣暂未核实，需登录官方结算页实时核对。',
    ],
    targetAudience: '注重连续在线稳定性、需要双入口冗余保护的日常办公用户。',
    purchaseNotes: '结账可使用优惠码 sd88 核实折后金额，优先月付测试双入口切换体验。',
    reviewParagraphs: [
      '单入口专线在遇到机房维护时容易出现短时波动，闪电鼠通过 IEPL 双入口冗余结构提升链路可用性，适合对连续在线稳定性有一定要求的日常办公用户。',
    ],
    rankingTags: ['stable', 'monthly', 'dedicated', 'streaming'],
  },
  {
    order: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    alias: 'LiuLianYun',
    accentColor: '#7c3aed',
    heroTint: 'rgba(76, 29, 149, 0.55)',
    featured: false,
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    httpWarning: '官方提供的入口链接为 HTTP 协议（实测同域名 HTTPS 亦可访问，此处按要求保留原始入口），注册时请使用独立随机密码。',
    positioning: 'IPLC / IEPL 组合专线 · 地区分布均衡与流媒体向',
    summary:
      '榴莲云采用 IPLC / IEPL 组合专线，节点地区分布均衡，侧重高清流媒体与日常浏览，月付原价 ¥24 起（参考 7 折码 ll88 约 ¥16.80/月起）。',
    lineArchitecture: 'IPLC / IEPL 组合专线',
    lineTags: ['IPLC专线', 'IEPL专线', '流媒体向'],
    protocols: ['Shadowsocks', 'Trojan'],
    regions: '地区分布均衡（以官方节点列表为准）',
    startingMonthly: '¥24/月起',
    trafficSpec: '以官方当前页面为准',
    discountCode: 'll88',
    discountNote: '参考 7 折码 ll88（折后约 ¥16.80/月起）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '全平台客户端支持（具体并发以官方当前页面为准）',
    supportedClients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    aiSupport: '支持常见美/日/新节点接入 AI 工具。',
    streamingSupport: '侧重高清流媒体与日常顺畅浏览。',
    pros: [
      'IPLC 与 IEPL 组合专线搭配均衡的地区分布，满足日常影音娱乐需求。',
      '配合 7 折参考码 ll88 后月付成本控制在 ¥17 元以内。',
    ],
    cautions: [
      '原始注册入口为 HTTP 链接，注册账号时请务必使用独立随机密码与独立邮箱。',
      '具体月度流量额度暂未核实，需在官方商店页实时查看。',
    ],
    targetAudience: '侧重高清流媒体日常播放、需要均衡地区分布的用户。',
    purchaseNotes: '结账可核验 7 折码 ll88；请勿在 HTTP 页面复用常用个人密码。',
    reviewParagraphs: [
      '榴莲云将 IPLC 与 IEPL 线路组合调度，在保持主流地区可用性的同时兼顾日常高清流媒体播放体验。注册时请保持良好的密码隔离习惯。',
    ],
    rankingTags: ['monthly', 'dedicated', 'streaming'],
  },
  {
    order: 12,
    slug: 'shenxingjiasu',
    name: '神行加速',
    alias: 'ShenXing',
    accentColor: '#0f766e',
    heroTint: 'rgba(19, 78, 74, 0.55)',
    featured: false,
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    positioning: 'IEPL 智能选路专线 · 移动网络切换衔接优化',
    summary:
      '神行加速采用 IEPL 智能选路专线，针对蜂窝移动网络与 Wi-Fi 频繁切换场景做了连接优化，月付原价 ¥23 起（参考 7 折码 sx0077 约 ¥16.10/月起）。',
    lineArchitecture: 'IEPL 智能选路专线',
    lineTags: ['IEPL专线', '移动优化', '智能选路'],
    protocols: ['Shadowsocks', 'Trojan'],
    regions: '主流亚太与欧美地区（以官方节点列表为准）',
    startingMonthly: '¥23/月起',
    trafficSpec: '以官方当前页面为准',
    discountCode: 'sx0077',
    discountNote: '参考 7 折码 sx0077（折后约 ¥16.10/月起）',
    multiplier: '暂未核实（以官方当前节点列表为准）',
    deviceLimit: '手机、平板与桌面全平台支持',
    supportedClients: ['Shadowrocket', 'Clash Verge Rev', 'v2rayN', 'Quantumult X'],
    aiSupport: '支持移动端 AI 应用连接。',
    streamingSupport: '满足移动端日常视频与网页加速需求。',
    pros: [
      '针对 4G/5G 蜂窝网络与 Wi-Fi 频繁切换场景做了连接衔接优化，适合移动办公。',
      '配合 7 折参考码 sx0077 后起步月付约 ¥16.10。',
    ],
    cautions: [
      '冷门国家节点覆盖有限，具体套餐流量额度暂未核实，需以官方结算页为准。',
    ],
    targetAudience: '经常在室外 4G/5G 与室内 Wi-Fi 间切换的手机、平板与移动办公用户。',
    purchaseNotes: '结账可输入优惠码 sx0077 核验 7 折金额，建议搭配 Shadowrocket 或 Clash Meta Android 使用。',
    reviewParagraphs: [
      '对于经常在通勤途中切换蜂窝与 Wi-Fi 网络的移动端用户而言，网络切换时的重连速度往往比峰值带宽更影响体验。神行加速围绕移动端切换场景做了 IEPL 智能选路优化，适合作为移动端主力或辅助选择。',
    ],
    rankingTags: ['monthly', 'dedicated', 'ai'],
  },
];

export const BRANDS: BrandRecord[] = RAW_BRANDS.map((raw) => {
  const logo = getBrandLogo(raw.slug);
  const src = BRAND_SOURCES[raw.slug];
  return {
    ...raw,
    logoPath: logo.logoPath,
    logoAlt: logo.alt,
    plans: BRAND_PLANS[raw.slug] ?? [],
    dataSource: src.dataSourceLabel,
    verifiedDate: src.verifiedDate,
    unverifiedNotes: src.unverifiedNotes,
  };
});

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
