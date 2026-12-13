export interface ClientTool {
  id: string;
  name: string;
  platforms: string;
  badge: string;
  summary: string;
  protocols: string;
  guideUrl: string;
  highlight: string;
}

export const CLIENTS: ClientTool[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: 'Windows / macOS / Linux',
    badge: '桌面端主力',
    summary: '基于 Tauri 与 Mihomo (Clash.Meta) 内核的开源桌面客户端，支持 TUN 虚拟网卡与丰富分流规则。',
    protocols: 'Shadowsocks / Trojan / VLESS / Hysteria2 / VMess',
    guideUrl: '/knowledge/clients/clash-verge-rev-guide/',
    highlight: '界面现代、内核更新活跃，适合绝大多数桌面用户。',
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket (小火箭)',
    platforms: 'iOS / iPadOS / macOS (Apple Silicon)',
    badge: 'iOS 必备',
    summary: 'iOS 生态普及率极高的轻量代理客户端，支持一键扫码导入订阅、按规则分流与本地 DNS 配置。',
    protocols: 'Shadowsocks / Trojan / VLESS / Hysteria2 / VMess',
    guideUrl: '/knowledge/clients/shadowrocket-guide/',
    highlight: '后台占用低、启动迅速，需使用外区 Apple ID 下载。',
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    platforms: 'Windows / Linux',
    badge: 'Windows 轻量',
    summary: 'Windows 平台老牌开源客户端，支持切换 Xray-core 与 sing-box 双内核，适合纯协议直连或轻量系统代理。',
    protocols: 'VLESS / Trojan / Shadowsocks / Hysteria2 / VMess',
    guideUrl: '/knowledge/clients/v2rayn-guide/',
    highlight: '绿色免安装、内核切换灵活，调试单节点日志直观。',
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    platforms: 'Windows / macOS / Linux / iOS / Android',
    badge: '全平台新内核',
    summary: '新一代通用代理平台内核，原生高效支持 VLESS Reality、Hysteria2 与精细化路由规则集（Rule Set）。',
    protocols: 'VLESS / Hysteria2 / Trojan / Shadowsocks / TUIC',
    guideUrl: '/knowledge/clients/sing-box-guide/',
    highlight: '内存占用低、性能优异，适合进阶玩家与全平台统一配置。',
  },
  {
    id: 'mihomo',
    name: 'Mihomo (Clash.Meta) 内核',
    platforms: '全平台核心 / 软路由',
    badge: '核心引擎',
    summary: 'Clash Verge Rev、Clash Nyanpasu、OpenClash 等主流客户端共同依赖的底层代理内核。',
    protocols: 'VLESS / Hysteria2 / Trojan / Shadowsocks / WireGuard',
    guideUrl: '/knowledge/clients/mihomo-core-guide/',
    highlight: '理解 Mihomo 的配置结构即可触类旁通多数 Clash 系软件。',
  },
  {
    id: 'surge',
    name: 'Surge',
    platforms: 'macOS / iOS',
    badge: 'Apple 旗舰',
    summary: '面向 macOS 与 iOS 的专业网络调试与代理工具，提供深度抓包、模块覆写与精细策略组。',
    protocols: 'Shadowsocks / Trojan / VMess / Snell / Hysteria2',
    guideUrl: '/knowledge/clients/surge-and-qx-guide/',
    highlight: '网络接管稳定性极高，适合开发与高级网络规则定制。',
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X (圈 X)',
    platforms: 'iOS / iPadOS',
    badge: 'iOS 分流重写',
    summary: '专注于 HTTP 重写、脚本扩展与灵活策略组的 iOS 经典网络工具。',
    protocols: 'Shadowsocks / Trojan / VMess / VLESS',
    guideUrl: '/knowledge/clients/surge-and-qx-guide/',
    highlight: '策略组图标与分流规则生态丰富，适合熟悉规则语法的用户。',
  },
  {
    id: 'stash',
    name: 'Stash',
    platforms: 'iOS / iPadOS / macOS',
    badge: '原生 Clash 生态',
    summary: 'Apple 生态下的原生 Clash 兼容客户端，直接兼容标准 Clash YAML 订阅与覆写脚本。',
    protocols: 'Shadowsocks / Trojan / VLESS / Hysteria2 / VMess',
    guideUrl: '/knowledge/clients/clash-verge-rev-guide/',
    highlight: '与桌面端 Clash 配置无缝互通，降低多端维护成本。',
  },
  {
    id: 'openclash',
    name: 'OpenClash (OpenWrt 软路由)',
    platforms: 'OpenWrt 路由器 / 旁路由',
    badge: '全家透明代理',
    summary: '运行在 OpenWrt 软路由上的 Clash 插件，可为局域网内电视、游戏主机与手机提供统一代理网关。',
    protocols: '支持 Mihomo 内核全部主流协议',
    guideUrl: '/knowledge/clients/mihomo-core-guide/',
    highlight: '适合 PS5 / Xbox / Apple TV 等无法直接安装客户端的设备。',
  },
];
