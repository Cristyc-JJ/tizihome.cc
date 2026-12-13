---
title: Mihomo 内核使用说明：配置结构、策略组、规则集与 DNS 机制
seoTitle: Mihomo 内核使用说明：配置结构、策略组、规则集与 DNS 机制｜梯子之家
description: 深入解析 Mihomo（原 Clash.Meta）核心配置文件结构、四大策略组调度逻辑、MRS/Rule-Providers 规则集治理、Fake-IP DNS 防泄露机制与 Sniffer 域名嗅探配置。
category: clients
directAnswer: Mihomo（原 Clash.Meta）是目前主流开源代理生态的核心引擎，被 Clash Verge Rev、FlClash 与 Clash Nyanpasu 等客户端广泛集成。掌握其 YAML 配置中的入站端口、策略组（select/url-test/fallback/load-balance）、规则集（rule-providers）以及基于 Fake-IP 的 DNS 分流机制，即可实现从个人电脑到软路由网关的高可用流量调度。
updatedAt: "2026-12-13"
tags:
  - Mihomo
  - Clash.Meta
  - 策略组
  - 规则集
  - Fake-IP DNS
faqs:
  - q: Mihomo 内核与早期的 Clash Premium 内核有什么核心差异？
    a: Clash Premium 已停止闭源更新，且不支持 VLESS、Hysteria2、TUIC 等现代协议。Mihomo 完全开源且持续迭代，不仅支持上述所有新协议，还引入了 Sniffer 域名嗅探、MRS 高性能二进制规则集、nameserver-policy 精细化 DNS 路由以及 Dialer-Proxy 链式代理等高级特性。
  - q: 策略组中的 url-test 和 fallback 应该如何选择？
    a: url-test 会在设定周期内自动测速并始终切换至延迟最低的节点，适合节点质量相近的自动优选；fallback 则严格按列表顺序优先使用第一个可用节点，只有当主节点完全不通时才顺延切换，适合“主力专线 + 备用中转”的稳定架构，避免 IP 频繁跳动触发风控。
  - q: 什么是 MRS 规则集，它比传统的 YAML 或 Text 规则集好在哪里？
    a: MRS（Mihomo Rule Set）是 Mihomo 专用的二进制规则格式。相比传统文本格式的规则集，MRS 在启动加载时的解析速度提升数倍，且内存占用极低，特别适合在内存受限的 OpenWrt 软路由或嵌入式设备上加载数万条域名/IP 规则。
  - q: 配置了 Fake-IP 后，为什么查询 DNS 依然返回真实 IP 或部分内网应用无法连接？
    a: 这通常是因为特定域名被命中了 `fake-ip-filter`（配置为返回真实 IP），或者操作系统绕过了 Mihomo 的 DNS 监听端口（例如浏览器开启了独立的 DoH 安全 DNS）。建议关闭浏览器的内置 DoH，确保所有 DNS 请求统一交由 Mihomo 内核调度。
relatedLinks:
  - label: Clash Verge Rev 桌面端完整教程
    href: /knowledge/clients/clash-verge-rev-guide/
  - label: sing-box 新一代通用内核指南
    href: /knowledge/clients/sing-box-guide/
  - label: 主流线路类型与 IPLC 专线解析
    href: /lines/
  - label: 客户端下载与配置入口
    href: /clients/
---

## 一、Mihomo 内核概述与协议栈演进

**Mihomo**（前身为业内熟知的 Clash.Meta）是当前桌面端、移动端及 OpenWrt 软路由领域应用最广泛的开源网络代理内核。在原版 Clash 生态停更之后，Mihomo 团队接过了核心引擎的演进重任，不仅保持了与传统 Clash YAML 配置语法的向后兼容，还在底层并发性能、内存安全以及新传输协议支持上进行了大规模重构。

从协议支持矩阵来看，Mihomo 已经实现了对现代抗审查与高吞吐协议的全覆盖：
- **经典传输协议**：Shadowsocks（支持 AEAD 与 2022-blake3 新规范）、VMess、Trojan。
- **新一代 TCP/TLS 协议**：VLESS（完整支持 XTLS-RPRX-Vision 流控与 Reality 抗主动探测技术）、Snell v4。
- **基于 QUIC 的 UDP 高速协议**：Hysteria2（具备主动拥塞控制与端口跳跃能力）、TUIC v5（极低握手延迟）。
- **底层隧道协议**：WireGuard、SSH 隧道以及链式代理（`dialer-proxy`）。

无论你使用的是图形化的 Clash Verge Rev、FlClash，还是直接在 Linux 服务器或软路由上以命令行守护进程方式运行 `mihomo -d /etc/mihomo`，理解其内部配置文件的运行逻辑都是实现网络高可用的关键。

---

## 二、核心配置文件结构全景拆解

一份完整且规范的 Mihomo `config.yaml` 配置文件通常由**基础运行参数**、**入站监听（Listeners）**、**DNS 模块**、**流量嗅探（Sniffer）**、**出站节点（Proxies / Proxy-Providers）**、**策略组（Proxy-Groups）**以及**路由规则（Rules / Rule-Providers）**七大核心区块组成。

### 1. 基础运行参数与入站配置

```yaml
# 基础控制开关
mixed-port: 7897               # 混合端口，同时监听 HTTP 与 SOCKS5 协议
allow-lan: false               # 是否允许局域网其他设备通过本机 IP 连接（软路由需设为 true）
bind-address: "*"              # 允许绑定的本地网卡地址
mode: rule                     # 运行模式：rule（规则分流）/ global（全局）/ direct（直连）
log-level: warning             # 日志级别：silent / error / warning / info / debug
ipv6: false                    # 若本地网络无稳定 IPv6 出口，建议关闭以避免双栈回退延迟
unified-delay: true            # 开启统一延迟计算，去除握手额外开销，使测速结果更贴近真实体感
tcp-concurrent: true           # 开启 TCP 并发连接，同时解析多个 IP 并选取最快建立连接的一路
find-process-mode: strict      # 进程匹配模式：strict / always / off，桌面端建议 strict

# 外部控制 API 与面板（供 MetaCubeXD / Yacd-Meta 等 Web 面板调用）
external-controller: 127.0.0.1:9097
secret: "your-strong-password-here"

# 持久化缓存配置（极大提升重启后的节点选中记忆与 Fake-IP 映射恢复速度）
profile:
  store-selected: true
  store-fake-ip: true
```

其中，`tcp-concurrent: true` 与 `unified-delay: true` 是 Mihomo 极具实用价值的性能开关。当域名解析出多个 A 记录（IPv4 地址）时，开启 `tcp-concurrent` 会并行发起 TCP SYN 握手并采纳最先响应的链路，有效规避单点 IP 拥塞导致的网页首屏白屏。

### 2. 节点定义与外部订阅托管（Proxy-Providers）

除了将节点明文写在 `proxies:` 列表中，对于拥有多条订阅或需要将多个机场节点整合在一起的进阶用户，**`proxy-providers`（代理集合）** 是更优雅的工程化方案。它允许内核按周期自动拉取远程节点文件，并通过正则表达式过滤、重命名或排除无效节点（如到期提醒、剩余流量提示等伪节点）：

```yaml
proxy-providers:
  IPLC_Main:
    type: http
    url: "https://example.com/sub/your-token"
    interval: 43200            # 每 12 小时自动更新一次
    path: ./providers/iplc_main.yaml
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300            # 每 5 分钟后台静默测速一次
    filter: "^(?!.*(剩余流量|套餐到期|官网)).*$" # 正则排除信息类伪节点
```

---

## 三、策略组（Proxy Groups）类型与高可用调度逻辑

策略组决定了流量最终如何从众多节点中挑选出一条最优路径。Mihomo 提供了四种核心策略组类型，各自适用于截然不同的网络拓扑与业务场景：

| 策略组类型 | 核心调度机制 | 适用场景 | 典型风险与注意事项 |
| --- | --- | --- | --- |
| `select` | 纯手动指定，支持嵌套其他策略组 | 日常主力分组、AI/流媒体特定地区手动锁定 | 节点故障时不会自动切换，需人工干预 |
| `url-test` | 定期并发测速，自动选中延迟最低的节点 | 节点数量多、质量接近的自动优选池 | 若 `tolerance` 过小，会导致出口 IP 频繁跳动 |
| `fallback` | 严格按列表顺序测试，仅当首个节点失效才顺延 | “主力 IPLC 专线 + 备用公网中转”高可用架构 | 需将最稳定、倍率最划算的节点排在第一位 |
| `load-balance` | 按哈希或轮询将请求分散到多个节点 | 高并发爬虫、多线程大文件下载带宽叠加 | 极易触发银行、AI 平台的多 IP 异地风控 |

### 高可用混合调度配置实战

假设你同时拥有**边缘节点**的稳定 IPLC 专线与另一家机场的备用节点，既希望日常优先使用低延迟的专线，又希望在极端网络波动时自动无缝切换到备用节点，并且为 ChatGPT/Claude 单独保留不跳 IP 的美国静态出口组，可以按如下方式编排：

```yaml
proxy-groups:
  # 1. 总入口策略组：供规则最终指向
  - name: "🚀 节点选择"
    type: select
    proxies:
      - "🛡️ 高可用自动故障转移"
      - "⚡ 香港最低延迟"
      - "🇺🇸 美国静态AI"
      - DIRECT

  # 2. Fallback 故障转移组：优先走香港主力，不通时自动切换至新加坡或日本备用
  - name: "🛡️ 高可用自动故障转移"
    type: fallback
    proxies:
      - "⚡ 香港最低延迟"
      - "🇸🇬 新加坡备用"
      - "🇯🇵 日本备用"
    url: "https://www.gstatic.com/generate_204"
    interval: 180
    lazy: true                 # 无人使用该组时不后台测速，节省带宽与电量

  # 3. URL-Test 自动测速组：设置 50ms 容差防止频繁切换
  - name: "⚡ 香港最低延迟"
    type: url-test
    use:
      - IPLC_Main
    filter: "香港|HK|HongKong"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50              # 只有新节点比当前节点快 50ms 以上才触发切换

  # 4. 独立 AI 专用组：使用 select 锁定单一美国节点，防止频繁换 IP 导致封号
  - name: "🇺🇸 美国静态AI"
    type: select
    use:
      - IPLC_Main
    filter: "美国|US|America"
```

---

## 四、规则引擎与 `rule-providers` 模块化治理

在早期配置中，动辄上万行的规则全部堆砌在 `rules:` 下方，不仅难以维护，还会导致文本编辑器卡顿。Mihomo 推荐使用 **`rule-providers`（规则集）** 将规则与主配置解耦，并原生引入了 **MRS（Mihomo Rule Set）** 二进制格式。

### 1. 规则匹配逻辑与 `no-resolve` 的重要性

Mihomo 的规则匹配遵循**自上而下、首次命中即终止**的原则。常见规则关键词包括：
- `DOMAIN` / `DOMAIN-SUFFIX` / `DOMAIN-KEYWORD`：精确域名、域名后缀及关键词匹配。
- `IP-CIDR` / `IP-CIDR6`：目标 IPv4/IPv6 网段匹配。
- `GEOIP`：基于 MaxMind/MetaCubeX IP 归属地数据库的国家代码匹配（如 `GEOIP,CN,DIRECT`）。
- `PROCESS-NAME`：按发起请求的本地进程名称匹配（如 `PROCESS-NAME,qbittorrent.exe,DIRECT` 防止 PT 下载耗尽机场流量）。

> **关键细节**：当规则列表中出现 `IP-CIDR` 或 `GEOIP` 规则时，如果流量最初是以“域名”形式进入内核的，内核默认会先向 DNS 发起一次解析以获取目标 IP 才能判断是否命中该条 IP 规则。如果在局域网或某些场景下不希望触发多余的远程 DNS 解析，或者该规则位于分流末尾仅用于兜底，**必须附加 `no-resolve` 参数**（例如 `GEOIP,CN,DIRECT,no-resolve`），否则极易在无代理或 DNS 延迟时造成整个连接卡顿。

### 2. MRS 与 YAML 规则集配置示例

```yaml
rule-providers:
  # 使用 MRS 二进制规则集，加载速度极快、内存占用极低
  geosite-cn:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
    path: ./ruleset/geosite-cn.mrs
    interval: 86400

  geoip-cn:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs"
    path: ./ruleset/geoip-cn.mrs
    interval: 86400

  geosite-openai:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/openai.mrs"
    path: ./ruleset/geosite-openai.mrs
    interval: 86400

rules:
  - RULE-SET,geosite-openai,🇺🇸 美国静态AI
  - RULE-SET,geosite-cn,DIRECT
  - RULE-SET,geoip-cn,DIRECT,no-resolve
  - MATCH,🚀 节点选择
```

---

## 五、Mihomo DNS 机制与防泄露工程

DNS 污染与 DNS 泄露是代理配置中最容易出错、也最直接影响网页打开速度的环节。如果国内网站被解析到境外 CDN 节点，会导致看视频转圈；如果境外被屏蔽域名在本地运营商 DNS 上直接裸奔查询，则会遭遇 DNS 污染或暴露访问记录。

### 1. Fake-IP 与 Redir-Host 的核心区别

- **Redir-Host 模式**：Mihomo 收到域名查询请求后，会真实向上游 DNS 发起解析并把真实 IP 返回给客户端；当客户端随后向该真实 IP 发起连接时，Mihomo 再尝试将 IP 反查回域名以匹配规则。缺点是首次访问存在明显的 DNS 查询等待时间，且部分场景下反查域名可能失败。
- **Fake-IP 模式（强烈推荐）**：Mihomo 收到域名查询请求后，**不等待真实解析完成**，直接从 `198.18.0.1/16` 保留网段中分配一个虚假 IP 秒速返回给客户端，同时在内部建立“Fake-IP ↔ 域名”的映射表。客户端随后向 `198.18.x.x` 发起连接，Mihomo 直接查表获知原始域名并命中规则：若走直连，再由本地 DNS 解析真实 IP 并发起直连；若走代理，**直接将域名透传给远端代理服务器去解析**（彻底杜绝本地 DNS 泄露与污染）。

### 2. 工业级防泄露 DNS 配置模板

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  respect-rules: true          # 关键开关：让 DNS 上游服务器本身也遵循 rules 分流策略！
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "+.stun.*.*"
    - "+.msftconnecttest.com"
    - "time.*.com"
    - "ntp.*.com"
  # 仅用于解析下方 DoH 服务器域名的引导 DNS，必须是纯 IP
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 默认国内加密 DNS（DoH），用于直连域名解析
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 配合 respect-rules 使用的代理服务器域名专用 DNS，防止代理节点域名解析死锁
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
  # 精细化域名 DNS 路由策略
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
    "geosite:geolocation-!cn":
      - "https://1.1.1.1/dns-query#🚀 节点选择"
      - "https://dns.google/dns-query#🚀 节点选择"
```

注意配置中的 `respect-rules: true` 与 `#🚀 节点选择` 后缀语法：它明确指示 Mihomo 在查询非中国大陆域名时，加密的 DoH 请求必须通过代理策略组转发，从而从根本上消除 DNS 泄露测试（如 `dnsleaktest.com`）中出现国内运营商 IP 的隐患。

---

## 六、Sniffer 域名嗅探与链式代理进阶应用

### 1. Sniffer 域名嗅探解决纯 IP 直连痛点

在软路由透明代理或部分移动端 App 中，应用程序有时会跳过系统 DNS 直接向硬编码的 IP 地址发起 TLS 或 HTTP 请求。此时规则中的 `DOMAIN-SUFFIX` 完全无法命中，导致流量落入兜底策略。开启 Mihomo 的 **Sniffer（流量嗅探）** 模块后，内核会在连接建立的瞬间读取 TLS 握手的 SNI（Server Name Indication）字段或 HTTP Host 头，自动还原出真实域名并重新执行规则匹配：

```yaml
sniffer:
  enable: true
  force-dns-mapping: true
  parse-pure-ip: true          # 对纯 IP 流量强制执行嗅探
  override-destination: true   # 用嗅探出的真实域名替换目标地址
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud"            # 跳过米家等物联网设备的非标准 TLS 握手，防止断连
    - "+.apple.com"
```

### 2. Dialer-Proxy 链式代理配置

如果你购买了**边缘节点**等高稳定性 IPLC 专线作为第一跳中转，同时自己又在海外购买了一台拥有纯净原生住宅 IP 的落地 VPS（用于注册严苛的海外金融账号或 AI 服务），可以通过 Mihomo 的 `dialer-proxy` 字段直接将两者串联，无需在服务器上繁琐配置中转转发：

```yaml
proxies:
  - name: "🏠 我的纯净落地VPS"
    type: vless
    server: 203.0.113.10
    port: 443
    uuid: your-uuid-v4-here
    network: tcp
    tls: true
    flow: xtls-rprx-vision
    servername: example.com
    dialer-proxy: "⚡ 香港最低延迟" # 关键参数：通过前面的策略组连接这台落地机
```

配置完成后，所有发往 `🏠 我的纯净落地VPS` 的加密数据包都会先通过高稳定性的 IPLC 专线直达香港，再由香港节点转往你的海外落地服务器，既享受了专线的低延迟与抗封锁能力，又获得了完全独享的纯净终端 IP。

---

## 七、软路由部署、TUN 透明代理与性能调优清单

除了在桌面客户端内嵌运行，Mihomo 也是 OpenWrt、ImmortalWrt 软路由以及 Linux 家庭服务器（如旁路由网关）的核心引擎。在服务端或路由器环境下部署时，通常不启用桌面端的系统代理，而是直接通过 Mihomo 原生接管 **TUN 虚拟网卡** 或配合防火墙的 **TProxy** 实现全屋设备零配置透明代理。

### 1. 软路由 TUN 模式核心参数建议

在 Linux 软路由环境下，推荐使用 `system` 或 `mixed` 网络栈，并开启 `auto-route` 与 `auto-detect-interface`，避免在多网口（如 WAN、LAN、PPPoE 拨号口共存）环境下产生路由环路：

```yaml
tun:
  enable: true
  stack: mixed                 # mixed 兼顾 TCP 吞吐与 UDP 游戏/QUIC 转发稳定性
  dns-hijack:
    - "any:53"                 # 劫持局域网设备发往任意上游的 53 端口明文 DNS 请求
    - "tcp://any:53"
  auto-route: true             # 自动向内核路由表写入默认接管路由
  auto-detect-interface: true  # 自动绑定物理出口网卡，防止回环死锁
  strict-route: true           # 严格隔离非代理路由，防止局域网设备绕过 TUN 泄露
```

### 2. 内存与并发性能调优检查表

当 Mihomo 运行在内存仅有 256MB 或 512MB 的嵌入式路由器上时，不当的配置极易引发 OOM（内存溢出）导致断网。建议逐项核对以下工程优化项：

1. **规则集全面切换为 MRS 二进制格式**：相比传统 YAML 规则集在解析时构建庞大的字符串语法树，MRS 直接以紧凑的二进制前缀树（Trie）映射入内存，通常可节省百分之六十以上的内存开销。
2. **合理设置 `find-process-mode`**：在软路由网关模式下，数据包来自局域网其他手机或电脑，内核无法查询到发起进程的本地名称，此时务必将 `find-process-mode` 设为 `off`，减少无意义的 `/proc` 系统调用扫描开销。
3. **关闭全量连接日志与不必要的 GEO 数据库**：生产环境将 `log-level` 设为 `warning` 或 `error`；若规则集中已经全部改用按需下载的 `rule-providers`，则无需在配置中额外触发庞大的全量 `GeoSite.dat` 自动更新，保持启动轻量且迅速。
4. **启用 `keep-alive-interval` 与合理设定测速频率**：为避免后台数十个节点每分钟频繁测速消耗路由器 CPU 与机场连接数配额，建议将 `health-check` 与 `url-test` 的 `interval` 设为 `300` 至 `600` 秒，并开启 `lazy: true` 实现按需测速。

