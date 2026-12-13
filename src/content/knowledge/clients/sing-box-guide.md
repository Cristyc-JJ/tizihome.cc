---
title: sing-box 配置教程：新一代通用内核、VLESS/Hysteria2 与 Rule Set
seoTitle: sing-box 配置教程：新一代通用内核、VLESS/Hysteria2 与 Rule Set｜梯子之家
description: 深度解析新一代通用代理平台 sing-box 的 JSON 配置架构，涵盖入站出站（VLESS Reality、Hysteria2）、FakeIP DNS 路由、SRS 二进制 Rule Set 规则集与 TUN 透明代理配置。
category: clients
directAnswer: sing-box 是目前架构最现代、跨平台兼容性最强的新一代通用网络代理内核（官方图形客户端覆盖 iOS、macOS、Windows、Android 与 tvOS）。它采用结构化的 JSON 配置文件，原生支持 VLESS Reality、Hysteria2 等前沿协议，并通过高性能的 SRS 二进制 Rule Set 与精细化 DNS 路由引擎实现高并发下的零泄露分流。
updatedAt: "2026-12-13"
tags:
  - sing-box
  - 通用内核
  - VLESS Reality
  - Hysteria2
  - Rule Set
faqs:
  - q: 为什么越来越多客户端（如 v2rayN、nekobox、SFI/SFM）都在转向 sing-box 内核？
    a: 相比传统内核，sing-box 从零使用 Go 语言重构，代码结构高度模块化且内存占用更低。它原生统一支持所有主流入站与出站协议，不再依赖外部插件，并且在 Apple 全家桶（iOS/macOS/tvOS）与 Android 上均提供官方原生图形客户端，生态一致性极高。
  - q: sing-box 1.8 及以上版本为什么废弃了内置的 geosite/geoip 数据库，改用 Rule Set？
    a: 早期将全量 geosite.db 和 geoip.db 加载进内存会消耗数十 MB 内存，在 iOS 50MB 内存限制的扩展沙盒中极易崩溃。改用按需加载的 `.srs` 二进制 Rule Set（规则集）后，客户端只加载规则中实际用到的少数分类，内存占用大幅下降且更新更灵活。
  - q: "sing-box 的 `dns.rules` 和 `route.rules` 之间是什么关系？"
    a: "`dns.rules` 决定域名由哪个上游 DNS 服务器解析（例如国内域名走阿里云 DoH、境外域名走代理 DoH 或 FakeIP），而 `route.rules` 决定实际的数据包由哪个出站节点（直连、代理或拦截）转发。两者配合才能彻底避免 DNS 泄露与国内 CDN 绕路。"
  - q: 使用 sing-box 时，机场提供的 Clash 订阅链接可以直接导入吗？
    a: 不能直接导入。Clash 使用 YAML 格式，而 sing-box 使用严格的 JSON 格式。如果机场后台未直接提供 sing-box 专用订阅链接，需通过支持 sing-box 模板的订阅转换服务（如 Sub-Store）将节点转换为标准 JSON 配置后导入。
relatedLinks:
  - label: 客户端下载与多平台选型
    href: /clients/
  - label: Mihomo 内核配置与 DNS 机制对比
    href: /knowledge/clients/mihomo-core-guide/
  - label: v2rayN 多内核客户端教程
    href: /knowledge/clients/v2rayn-guide/
  - label: 主流代理协议与线路解析
    href: /lines/
---

## 一、sing-box 核心定位与架构优势

**sing-box** 被官方定义为“通用代理平台（The universal proxy platform）”，近年来在开源网络工程领域迅速崛起，已成为继 Mihomo 之后另一大核心标准引擎。它不仅作为底层内核被 v2rayN、NekoBox、Hiddify 等第三方客户端集成，官方还直接维护了覆盖全平台的原生图形客户端——**SFI（iOS）、SFM（macOS）、SFA（Android）与 SFT（Apple TV）**，真正实现了“一套 JSON 配置打通全设备”。

与传统分支内核相比，sing-box 的工程优势体现在以下四个维度：
1. **极致的内存控制**：全面采用按需加载的 **`.srs`（sing-box rule-set）** 二进制规则集取代臃肿的全量 `geosite.db` / `geoip.db`，在 iOS NetworkExtension 严苛的内存沙盒下依然能稳定长驻后台不闪退。
2. **原生全协议栈**：无需外部插件，直接内置 Shadowsocks（含 2022 规范）、VMess、VLESS（XTLS-Vision / Reality）、Trojan、Hysteria2、TUIC、WireGuard、SSH 等协议，且完美支持多路复用（`multiplex`）与 TCP Fast Open。
3. **声明式双向路由引擎**：将 `dns.rules`（解析阶段路由）与 `route.rules`（转发阶段路由）清晰分离，配合原生 `sniff`（协议嗅探）与 `fakeip` 模块，逻辑严谨且无隐式暗箱操作。
4. **注意版本演进兼容性**：sing-box 迭代节奏极快，**1.8.0** 引入了 Rule Set 取代 Geo 数据库，**1.10.0 / 1.11.0** 对部分路由 Action（如 `sniff`、`resolve`、`hijack-dns` 改写为标准 `action` 动作）进行了语法规范化。编写或迁移配置时务必核对所用内核版本号。

---

## 二、JSON 配置文件全景结构拆解

sing-box 的配置文件采用标准 **JSON** 格式（不允许末尾多余逗号，不支持原生注释，部分客户端支持 JSONC），核心由五大顶级对象构成：

```json
{
  "log": {},          // 日志级别与输出控制
  "dns": {},          // 上游 DNS 服务器、FakeIP 与域名解析规则
  "inbounds": [],     // 入站监听：如 TUN 虚拟网卡、Mixed 混合端口
  "outbounds": [],    // 出站节点：如 VLESS/Hysteria2 节点、策略组、direct、block
  "route": {}         // 路由转发规则、Rule Set 外部规则集引用
}
```

### 1. 日志与入站配置（`log` 与 `inbounds`）

桌面端或服务端通常同时配置一个 `tun` 入站（接管全系统流量）和一个 `mixed` 入站（同时提供 HTTP/SOCKS5 代理端口供特定软件手动指定）。以下是兼顾现代协议嗅探的入站示例（兼容 sing-box 1.11+ 动作路由规范）：

```json
{
  "log": {
    "level": "warn",
    "timestamp": true
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": [
        "172.19.0.1/30"
      ],
      "mtu": 9000,
      "auto_route": true,
      "strict_route": true,
      "stack": "mixed",
      "platform": {
        "http_proxy": {
          "enabled": true,
          "server": "127.0.0.1",
          "server_port": 7890
        }
      }
    },
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890
    }
  ]
}
```

配置中的 `platform.http_proxy` 是 sing-box 针对 macOS 与 Windows 的贴心设计：开启 TUN 模式的同时自动向系统注入本地 HTTP 代理提示，让部分优先读取系统代理的应用直接走混合端口，进一步降低 TUN 封包开销。

---

## 三、VLESS Reality 与 Hysteria2 出站及策略组配置

在实际生产环境中，出站（`outbounds`）不仅包含具体的服务器节点，还包含用于自动选路的 **`selector`（手动选择组）** 与 **`urltest`（自动测速组）**，以及内置的 `direct`（直连）与 `block`（拦截，1.11+ 推荐使用 route action `reject`）。

### 1. VLESS + XTLS-Vision + Reality 节点配置

Reality 是目前抗主动探测能力极强的传输协议，无需在服务端购买域名与申请 TLS 证书即可伪装成大型正规网站的 TLS 握手流量：

```json
{
  "type": "vless",
  "tag": "🇺🇸 美国-Reality",
  "server": "203.0.113.50",
  "server_port": 443,
  "uuid": "your-uuid-v4-here",
  "flow": "xtls-rprx-vision",
  "tls": {
    "enabled": true,
    "server_name": "www.microsoft.com",
    "utls": {
      "enabled": true,
      "fingerprint": "chrome"
    },
    "reality": {
      "enabled": true,
      "public_key": "your-server-public-key",
      "short_id": "a1b2c3d4"
    }
  }
}
```

### 2. Hysteria2 高速 UDP 节点配置

Hysteria2 基于 QUIC 协议，在跨洋高丢包、高延迟的公网线路环境下能通过主动拥塞控制榨干带宽（注意：若使用**边缘节点**等本身延迟极低、无丢包的 IPLC 专线，使用常规 TCP/Trojan/Shadowsocks 即可获得极佳稳定性；而在普通公网 VPS 或弱网环境下，Hysteria2 优势明显）：

```json
{
  "type": "hysteria2",
  "tag": "🇯🇵 日本-Hy2",
  "server": "jp.example.com",
  "server_port": 443,
  "up_mbps": 50,
  "down_mbps": 300,
  "password": "your-hy2-password",
  "tls": {
    "enabled": true,
    "server_name": "jp.example.com"
  }
}
```

### 3. 策略组编排示例

```json
{
  "outbounds": [
    {
      "type": "selector",
      "tag": "🚀 节点选择",
      "outbounds": [
        "⚡ 自动优选",
        "🇺🇸 美国-Reality",
        "🇯🇵 日本-Hy2",
        "direct"
      ],
      "default": "⚡ 自动优选"
    },
    {
      "type": "urltest",
      "tag": "⚡ 自动优选",
      "outbounds": [
        "🇺🇸 美国-Reality",
        "🇯🇵 日本-Hy2"
      ],
      "url": "https://www.gstatic.com/generate_204",
      "interval": "3m",
      "tolerance": 50
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ]
}
```

---

## 四、DNS 路由与 FakeIP 零泄露机制

sing-box 的 DNS 模块设计得极为严密。为了让国内域名走国内加密 DNS（保证 CDN 就近调度）、境外域名走 FakeIP 或远端代理 DNS（防止污染与泄露），同时避免代理服务器自身域名陷入解析死循环，建议按以下结构配置 `dns` 区块：

```json
{
  "dns": {
    "servers": [
      {
        "tag": "dns_proxy",
        "address": "https://1.1.1.1/dns-query",
        "detour": "🚀 节点选择"
      },
      {
        "tag": "dns_direct",
        "address": "https://dns.alidns.com/dns-query",
        "address_resolver": "dns_resolver",
        "detour": "direct"
      },
      {
        "tag": "dns_resolver",
        "address": "223.5.5.5",
        "detour": "direct"
      },
      {
        "tag": "dns_fakeip",
        "address": "fakeip"
      }
    ],
    "rules": [
      {
        "outbound": "any",
        "server": "dns_direct"
      },
      {
        "rule_set": [
          "geosite-cn"
        ],
        "server": "dns_direct"
      },
      {
        "query_type": [
          "A",
          "AAAA"
        ],
        "server": "dns_fakeip"
      }
    ],
    "fakeip": {
      "enabled": true,
      "inet4_range": "198.18.0.0/15"
    },
    "strategy": "ipv4_only",
    "final": "dns_proxy"
  }
}
```

**核心逻辑解析**：
1. `outbound: "any"`（或指定代理节点域名规则）确保用于建立代理隧道的服务器域名本身通过 `dns_direct` 直接解析，防止“先有鸡还是先有蛋”的死锁。
2. 命中 `geosite-cn` 规则集的国内域名全部交由 `dns_direct`（阿里云 DoH）解析，确保淘宝、B站、微信等国内服务拿到最快的本地 CDN IP。
3. 其余未命中直连规则的境外 `A`/`AAAA` 请求直接命中 `dns_fakeip`，由内核在本地瞬间生成 `198.18.x.x` 虚拟 IP 响应，彻底杜绝向本地运营商泄露任何境外域名查询记录。

---

## 五、Rule Set 规则集治理与路由转发（`route`）

在 `route` 区块中，我们需要声明外部 `.srs` 二进制规则集的来源（例如 MetaCubeX 或 SagerNet 官方维护的规则集镜像），并在 `rules` 数组中自上而下编排分流策略：

```json
{
  "route": {
    "auto_detect_interface": true,
    "final": "🚀 节点选择",
    "rules": [
      {
        "action": "sniff"
      },
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      },
      {
        "rule_set": "geosite-openai",
        "outbound": "🇺🇸 美国-Reality"
      },
      {
        "rule_set": [
          "geosite-cn",
          "geoip-cn"
        ],
        "outbound": "direct"
      }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/cn.srs",
        "download_detour": "🚀 节点选择",
        "update_interval": "1d"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geoip/cn.srs",
        "download_detour": "🚀 节点选择",
        "update_interval": "1d"
      },
      {
        "tag": "geosite-openai",
        "type": "remote",
        "format": "binary",
        "url": "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@sing/geo/geosite/openai.srs",
        "download_detour": "🚀 节点选择",
        "update_interval": "1d"
      }
    ]
  }
}
```

### 验证与调试命令

编写完 `config.json` 后，在正式启动服务之前，强烈建议先在命令行使用 sing-box 内置的校验工具检查语法与规则合法性：

```bash
# 检查 JSON 配置文件语法与字段兼容性
sing-box check -c config.json

# 格式化配置文件
sing-box format -c config.json -w

# 前台启动并输出实时调试日志
sing-box run -c config.json
```

若 `check` 命令返回无任何报错，则说明整套配置逻辑闭环。对于不想手写冗长 JSON 的用户，也可以利用 **Sub-Store** 等订阅管理工具，结合社区成熟的 sing-box 模板，自动将机场节点注入上述标准架构中，一键生成供 SFI/SFM/SFA 或 v2rayN 直接使用的订阅地址。

---

## 六、内核横向对比与多平台官方客户端部署要点

在决定是否将主力环境迁移至 sing-box 之前，理解它与另外两大主流内核（Mihomo、Xray-core）在工程定位上的差异非常关键：

| 评估维度 | sing-box | Mihomo（Clash.Meta） | Xray-core |
| --- | --- | --- | --- |
| 配置文件格式 | 严格 JSON（结构严谨，适合程序生成） | YAML（人类可读性强，支持注释与覆写） | JSON（传统数组式路由） |
| 规则集性能 | 原生 `.srs` 二进制前缀树，内存占用极低 | 支持 `.mrs` 二进制规则集，性能同样优异 | 依赖全量 `geosite.dat` / `geoip.dat` |
| 官方全平台 GUI | 提供 SFI/SFM/SFA/SFT 原生官方客户端 | 无官方 GUI，依赖 Clash Verge Rev 等第三方 | 无官方 GUI，依赖 v2rayN 等第三方 |
| 协议前瞻性 | 极高，率先支持 ShadowTLS v3、Hysteria2 等 | 极高，全面跟进各类新协议 | 专精 VLESS Reality 与 XTLS-Vision |
| 调试与排错门槛 | 较高（严格校验语法，版本间偶有破坏性变更） | 中等（社区模板与前端面板极其丰富） | 较低（文档与桌面工具成熟） |

### 多平台官方客户端使用差异

sing-box 官方在各大应用商店提供的图形客户端（**SFI** 对应 iOS、**SFM** 对应 macOS、**SFA** 对应 Android、**SFT** 对应 Apple TV）共享同一套核心引擎，但在系统权限与交互逻辑上各有侧重：
1. **iOS 与 Apple TV 端（SFI / SFT）**：同样受限于苹果官方的网络扩展沙盒内存上限。在导入配置时，务必确认已删除冗余的全量域名列表，全部改用远程按需下载的 `.srs` 二进制规则集。同时在 Apple TV 上部署 SFT 后，可直接在电视大屏上通过同一套配置文件观看海外流媒体，并支持从 iPhone 端通过局域网或 iCloud 同步配置。
2. **macOS 端（SFM）**：提供了两种安装包形态——App Store 版本（运行在严格沙盒中）与官网提供的独立版本（Standalone，支持系统扩展）。若需要在 Mac 上稳定接管终端、Docker 以及虚拟机流量，建议优先安装独立版或确认已授予系统网络扩展权限，同时保持 `auto_route: true` 与 `platform.http_proxy.enabled: true` 开启。
3. **Android 端（SFA）**：在安卓设备上开启 TUN 模式时，SFA 支持按应用分包（`package_name` 或界面中的 Per-App Proxy 开关）。对于国内银行、支付以及本地生活类应用，可以直接在应用分流列表中将其设为绕过代理（Exclude），从而彻底避免金融应用检测 VPN 环境或加载缓慢。

---

## 七、版本演进注意事项与高频故障排查清单

sing-box 的快速迭代带来了极高的性能收益，但也意味着不同大版本之间的配置语法存在演进差异，在排查故障时应重点关注以下五个环节：

### 1. 路由 Action 语法升级（1.10 / 1.11+ 迁移要点）

在早期版本中，流量嗅探（`sniff`）和 DNS 劫持通常作为入站字段（如 `sniff: true`）或特殊出站（`type: dns` / `type: block`）存在；而在最新的 **1.11.0+** 规范中，这些行为被统一抽象为 `route.rules` 中的标准 **`action`** 动作：
- **协议嗅探**：在规则最顶部放置 `{"action": "sniff"}`，替代旧版入站中的 `sniff` 开关。
- **DNS 劫持**：使用 `{"protocol": "dns", "action": "hijack-dns"}` 替代旧版单独声明的 `dns-out` 出站。
- **广告拦截**：直接使用 `{"rule_set": "geosite-category-ads-all", "action": "reject"}`，无需再在 `outbounds` 中手动定义一个 `block` 出站节点。
如果升级内核后启动报错提示 `outbound type dns is deprecated` 或字段已废弃，说明配置文件仍停留在旧版语法，使用新版 sing-box 自带的校验命令即可快速定位需要替换的行号。

### 2. 入站 TUN 参数的合理取舍

很多用户照搬网上的配置后，发现开启 TUN 模式会导致视频通话卡顿或部分内网服务断连，通常与以下三个参数有关：
- **`mtu` 设置**：默认 `9000` 在本地桌面及千兆内网环境中吞吐极高，但在部分移动蜂窝网络或特定宽带拨号环境下，过大的 MTU 可能导致 UDP 分片丢包。若遇到网页能开但图片加载不全、QUIC 协议频繁超时，可将 `mtu` 调整为标准的 `1500` 或 `1400`。
- **`stack` 网络栈选择**：`system` 栈直接调用操作系统内核网络协议栈，TCP 吞吐最高且 CPU 占用最低；`gvisor` 栈在用户态模拟完整 TCP/IP 协议栈，兼容性极佳但高并发下略耗 CPU；`mixed` 混合栈结合了 `system` 处理 TCP 与 `gvisor` 处理 UDP 的优势，是桌面端与软路由最稳妥的默认选择。
- **`strict_route` 严格路由**：开启后内核会强制阻止绕过 TUN 网卡的旁路流量，防泄露能力极强；但如果本机同时运行了局域网文件共享、虚拟机桥接或公司内网客户端，开启严格路由可能阻断正常的内网互访，此时可暂时将其设为 `false` 观察是否恢复。

### 3. 高频故障快速定位表

1. **导入订阅或启动时提示 JSON 解析失败**：sing-box 使用严格的 RFC 8259 JSON 标准，任何多余的尾随逗号（例如最后一个花括号前的 `,`）、未转义的双引号或 `//` 注释都会导致解析中断。在导入前使用 `sing-box check -c config.json` 或标准 JSON 校验器检查一遍即可根除。
2. **开启 FakeIP 后本地局域网设备或内网域名无法访问**：检查 `dns.rules` 中是否优先放行了内网域名后缀（如 `.local`、`.lan`）以及 `route.rules` 中是否包含了 `{"ip_is_private": true, "outbound": "direct"}`。同时，部分系统连通性检测域名（如微软的 `msftconnecttest.com`）若被分配了 FakeIP，可能会导致 Windows 任务栏右下角误报“无 Internet 访问”，可在 `dns.rules` 中将其显式指定由 `dns_direct` 解析真实 IP。
3. **Rule Set 下载超时导致内核启动卡死**：首次启动 sing-box 时，如果远程 `.srs` 规则集托管在 GitHub 原始域名且 `download_detour` 配置不当（例如试图通过一个尚未建立连接的代理出站去下载规则，或者直连访问 GitHub 被阻断），内核会一直卡在初始化阶段。建议将规则集 URL 替换为国内可稳定直连的 CDN 镜像，或将 `download_detour` 设为 `direct`（直连 CDN）以确保内核秒级启动。
4. **节点延迟显示正常但网页打不开**：打开客户端实时日志并将级别调整为 `info` 或 `debug`，观察报错关键词。若出现 `dial tcp: lookup xxx: no such host`，说明代理节点自身的域名解析失败，检查 `dns.rules` 中是否遗漏了 `{"outbound": "any", "server": "dns_direct"}` 引导规则；若出现 `tls: handshake failure` 或 `connection reset`，则可能是节点端口被阻断、本地系统时间误差超过 90 秒，或 Reality 的 `short_id` / `public_key` 参数填写错误。

### 4. 面向生产环境的日常维护与监控建议

在长期运行 sing-box 作为主力客户端或家庭网关时，建立一套轻量化的日常巡检习惯可以大幅减少突发断网的概率。建议开启轻量级 Clash API 面板（在配置中声明 `experimental.clash_api`），这样即使在无头服务器或纯命令行环境下，也能通过浏览器打开 MetaCubeXD 或 Yacd 面板直观查看实时连接数、当前选中的策略组节点以及每条流量的规则命中去向。

当需要排查某个特定网站或桌面应用是否准确命中了预期分流规则时，切忌盲目修改大段路由配置，而是先在控制面板的连接列表中检索目标域名，确认它究竟是匹配到了 `direct`、`geosite-cn` 还是落入了 `final` 兜底出站，再针对性地在 `route.rules` 顶部补充精确规则即可。保持配置文件结构清晰、定期备份可用的 `config.json` 版本，是稳定驾驭 sing-box 的基础。


