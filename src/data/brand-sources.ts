export interface BrandSourceRecord {
  slug: string;
  brandName: string;
  portalHttpStatus: number;
  httpsAvailable: boolean;
  dataSourceLabel: string;
  verifiedDate: string;
  unverifiedNotes: string;
}

export const BRAND_SOURCES: Record<string, BrandSourceRecord> = {
  bianyuanjiedian: {
    slug: 'bianyuanjiedian',
    brandName: '边缘节点',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '年付与一次性套餐不同资料标价存在差异，统一以官方当前结算页面为准。',
  },
  jilianyun: {
    slug: 'jilianyun',
    brandName: '极连云',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '季付与半年付价格暂未公开，以官方当前页面为准。',
  },
  guangnianti: {
    slug: 'guangnianti',
    brandName: '光年梯',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '暂未公开一次性不限时套餐记录，季/半年付以官方当前页面为准。',
  },
  sujie: {
    slug: 'sujie',
    brandName: '速界',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '节点流量倍率暂未核实，以官方当前页面为准。',
  },
  kuaili: {
    slug: 'kuaili',
    brandName: '快狸',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '季付、年付及不限时套餐价格暂未公开，以官方当前页面为准。',
  },
  kexinyun: {
    slug: 'kexinyun',
    brandName: '可信云',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '并发设备数限制与高阶档位年付价格暂未核实，以官方当前页面为准。',
  },
  yunjiexian: {
    slug: 'yunjiexian',
    brandName: '云界线',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '各档位具体月流量配额、季/年付及设备限制暂未核实，以官方当前页面为准。',
  },
  dalaoyun: {
    slug: 'dalaoyun',
    brandName: '大佬云',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '各档位精确月流量配额与长周期价格暂未核实，以官方当前页面为准。',
  },
  huanqiuti: {
    slug: 'huanqiuti',
    brandName: '环球梯',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '具体流量配额与长周期价格暂未核实，以官方当前页面为准。',
  },
  shandianshu: {
    slug: 'shandianshu',
    brandName: '闪电鼠',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '各档位流量明细与长周期价格暂未核实，以官方当前页面为准。',
  },
  liulianyun: {
    slug: 'liulianyun',
    brandName: '榴莲云',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '注册入口保留原始 HTTP 地址（实测 HTTPS 同路径亦返回 200）；流量配额与长周期以官方当前页面为准。',
  },
  shenxingjiasu: {
    slug: 'shenxingjiasu',
    brandName: '神行加速',
    portalHttpStatus: 200,
    httpsAvailable: true,
    dataSourceLabel: '品牌官方入口与公开档案交叉核验',
    verifiedDate: '2026-12-13',
    unverifiedNotes: '具体流量配额与长周期价格暂未核实，以官方当前页面为准。',
  },
};
