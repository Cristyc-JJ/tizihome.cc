export interface BrandLogoRecord {
  slug: string;
  brandName: string;
  logoPath: string;
  alt: string;
  format: 'webp';
  source: string;
  verifiedStatus: '已核验本地化';
  verifiedDate: string;
}

export const BRAND_LOGOS: BrandLogoRecord[] = [
  {
    slug: 'bianyuanjiedian',
    brandName: '边缘节点',
    logoPath: '/images/brands/bianyuanjiedian.webp',
    alt: '边缘节点官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'jilianyun',
    brandName: '极连云',
    logoPath: '/images/brands/jilianyun.webp',
    alt: '极连云官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'guangnianti',
    brandName: '光年梯',
    logoPath: '/images/brands/guangnianti.webp',
    alt: '光年梯官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'sujie',
    brandName: '速界',
    logoPath: '/images/brands/sujie.webp',
    alt: '速界官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'kuaili',
    brandName: '快狸',
    logoPath: '/images/brands/kuaili.webp',
    alt: '快狸官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'kexinyun',
    brandName: '可信云',
    logoPath: '/images/brands/kexinyun.webp',
    alt: '可信云官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'yunjiexian',
    brandName: '云界线',
    logoPath: '/images/brands/yunjiexian.webp',
    alt: '云界线官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'dalaoyun',
    brandName: '大佬云',
    logoPath: '/images/brands/dalaoyun.webp',
    alt: '大佬云官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'huanqiuti',
    brandName: '环球梯',
    logoPath: '/images/brands/huanqiuti.webp',
    alt: '环球梯官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'shandianshu',
    brandName: '闪电鼠',
    logoPath: '/images/brands/shandianshu.webp',
    alt: '闪电鼠官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'liulianyun',
    brandName: '榴莲云',
    logoPath: '/images/brands/liulianyun.webp',
    alt: '榴莲云官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
  {
    slug: 'shenxingjiasu',
    brandName: '神行加速',
    logoPath: '/images/brands/shenxingjiasu.webp',
    alt: '神行加速官方品牌 Logo',
    format: 'webp',
    source: '品牌参考资料库本地化核验提取',
    verifiedStatus: '已核验本地化',
    verifiedDate: '2026-12-13',
  },
];

export function getBrandLogo(slug: string): BrandLogoRecord {
  const found = BRAND_LOGOS.find((item) => item.slug === slug);
  if (!found) {
    throw new Error(`Missing brand logo record for slug: ${slug}`);
  }
  return found;
}
