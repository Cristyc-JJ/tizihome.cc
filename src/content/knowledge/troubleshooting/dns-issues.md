---
title: "DNS 异常排查：DNS 污染、Fake-IP 冲突与 DoH 安全解析配置"
seoTitle: "DNS 异常排查：DNS 污染、Fake-IP 冲突与 DoH 安全解析配置｜梯子之家"
description: "域名解析到 198.18.0.1 导致软件报错、国内 CDN 变慢、或者海外网站 DNS 泄露与污染？深入解析 DNS 污染原理、Fake-IP 与 Redir-Host 模式差异，以及 Mihomo/Clash 最佳 DoH 分流配置。"
category: "troubleshooting"
directAnswer: "DNS 异常通常表现为“网页卡在正在解析主机”、国内网站被分配到海外 CDN 导致极慢、或局域网内网/企业应用因 Fake-IP（198.18.0.x）假地址而连接失败。排查与修复核心有三步：1. 使用 nslookup/dig 识别本地运营商 DNS 污染或劫持；2. 在客户端开启 DoH/DoT 加密解析，并严格区分国内域名（走阿里/腾讯 DoH）与海外域名（走 Cloudflare/Google DoH 或远程解析）；3. 遇到内网域名、游戏客户端或抓包工具与 Fake-IP 冲突时，将对应域名加入 fake-ip-filter 白名单，或切换为 redir-host 真实 IP 模式。"
updatedAt: "2026-12-13"
tags:
  - DNS污染
  - Fake-IP
  - DoH配置
  - DNS泄露
  - Mihomo规则
faqs:
  - q: "为什么用 ping 或 nslookup 查 google.com 返回了 198.18.0.12 这种奇怪的 IP？"
    a: "198.18.0.0/15 是 RFC 2544 保留的基准测试网段，也是 Clash/Mihomo/sing-box 在开启 Fake-IP 模式后默认分配的虚拟 IP 池。当你启用 Fake-IP 时，客户端为了实现零延迟 DNS 响应和精准规则匹配，会给查询的域名立即返回一个假 IP，再通过内存映射表将流量转发到对应节点，这是正常机制而非中了病毒。"
  - q: "开启代理后，国内网盘或视频网站（如 B 站、阿里云盘）变慢甚至解析到海外节点怎么办？"
    a: "这是因为客户端 DNS 配置不当，把本该由国内 DNS 解析的域名发给了海外的 8.8.8.8 或 1.1.1.1，导致国内 CDN 误以为你的位置在海外，给你分配了海外或跨网慢速服务器。只需在 Clash DNS 配置中正确设置 nameserver-policy（分流解析），让 geosite:cn 强制走 223.5.5.5 或 119.29.29.29 即可解决。"
  - q: "Fake-IP 模式和 Redir-Host 模式到底该选哪一个？"
    a: "绝大多数日常上网与流媒体场景推荐使用 Fake-IP，因为它可以避免二次 DNS 查询带来的额外延迟，彻底杜绝本地 DNS 泄露。但如果你需要连接公司内网 VPN、使用 Wireshark 抓包、玩某些校验真实 IP 的在线游戏，或者在路由器上做透明代理兼容老设备，建议将对应域名加入 fake-ip-filter，或直接切回 redir-host 模式。"
relatedLinks:
  - label: "连接成功但无法上网排查"
    href: "/troubleshooting/"
  - label: "TUN 模式与虚拟网卡配置"
    href: "/troubleshooting/"
  - label: "全平台客户端下载与教程"
    href: "/clients/"
  - label: "边缘节点 IPLC 专线介绍"
    href: "/brands/bianyuanjiedian/"
---

在代理网络的所有故障中，**DNS 问题是最隐蔽、最容易误导排错方向的**。很多时候你的节点延迟很低、带宽很足，但网页偏偏要卡在浏览器左下角 `正在解析主机 (Resolving host)...` 长达 5 秒，或者打开微信、淘宝、B 站突然慢如蜗牛，甚至连公司内网的 OA 系统都报错证书无效或无法连接。

这些问题 90% 都不是节点本身的问题，而是**域名解析链路（DNS）发生了污染、泄露、国内外分流倒挂，或者与客户端的 Fake-IP 机制产生了冲突**。下面从底层原理到实战配置，彻底讲透代理环境下的 DNS 排查与调优。

---

## 一、如何诊断：DNS 污染、DNS 劫持与 DNS 泄露

在修改配置之前，先用命令行工具搞清楚你的设备当前到底把域名解析到了哪里。

### 1. 用终端识别 DNS 污染与劫持

打开 Windows PowerShell 或 macOS/Linux 终端，分别向国内公共 DNS（如 `223.5.5.5`）和海外端口明文 DNS（如 `8.8.8.8`）发起一次查询：

```powershell
# Windows PowerShell
Resolve-DnsName -Name www.google.com -Server 223.5.5.5
Resolve-DnsName -Name www.google.com -Server 8.8.8.8 -DnsOnly
```

```bash
# macOS / Linux
dig @223.5.5.5 www.google.com +short
dig @8.8.8.8 www.google.com +short
```

**结果判读：**
* **DNS 污染特征**：无论你指定 `223.5.5.5` 还是明文 UDP `8.8.8.8:53`，返回的结果都是毫无规律的虚假 IP（如 Facebook/Twitter/Instagram 的某个固定不可达 IP，或者 `127.0.0.1`、`0.0.0.0`），且两次查询返回的 IP 可能完全不同。因为传统 UDP 53 端口是明文传输，中间路由设备会抢在真实服务器之前伪造一个假应答包发给你。
* **DNS 劫持特征**：本地运营商强制把所有发往外网 `53` 端口的请求透明重定向到运营商自己的缓存服务器，导致你访问冷门域名或海外接口时返回错误结果或广告纠错页。
* **Fake-IP 介入特征**：如果你在客户端开启了 TUN + Fake-IP，且没有指定 `-Server`，本地查询任何域名都会瞬间返回 `198.18.0.x`（例如 `198.18.0.15`）。这证明客户端已经成功接管了本机 53 端口的 DNS 解析。

### 2. 什么是 DNS 泄露（DNS Leak）？

如果你开启了代理访问海外网站，虽然页面最后走代理打开了，但你的设备在访问前**先用本地宽带的明文 DNS 解析了一次海外域名**，这被称为 DNS 泄露。
* **危害 1（隐私与阻断）**：本地运营商依然能看到你解析了哪些域名，且拿到的可能已经是污染后的假 IP。
* **危害 2（流媒体/AI 风控）**：Netflix、Disney+、ChatGPT 等服务会比对你的“DNS 解析出口地区”和“代理节点 IP 地区”。如果解析来自国内或香港，而你的代理落地在日本，极易触发地区不匹配拦截。

你可以在开启代理后，访问 `dnsleaktest.com` 或 `ipleak.net` 执行一次 Extended Test：如果结果列表中出现了**中国大陆电信/联通/移动的 DNS 服务器**，就说明存在明显的 DNS 泄露。

---

## 二、Fake-IP 与 Redir-Host 的核心冲突与应对

现代 Clash/Mihomo 和 sing-box 客户端提供两种核心 DNS 工作模式：`fake-ip` 和 `redir-host`。理解它们的区别，就能解决一半以上的疑难杂症。

| 对比维度 | Fake-IP 模式（推荐默认） | Redir-Host 模式（传统兼容） |
| :--- | :--- | :--- |
| **工作原理** | 收到 DNS 请求时，**立刻返回一个保留网段假 IP（`198.18.0.x`）**，并在内存记录 `假IP <-> 域名` 映射。直连流量再去真实解析，代理流量直接把**域名本身**发给远程节点解析。 | 客户端先向本地/远程 DNS 并发起真实查询，拿到真实 IP 后再结合 `IP-CIDR` / `GEOIP` 规则判断走直连还是代理。 |
| **响应速度** | **极快（零等待）**，省去了一次本地向海外查询真实 IP 的往返耗时。 | 较慢，依赖本地 DNS 缓存与并发查询速度。 |
| **DNS 泄露风险** | **极低**，被代理的域名根本不会在本地请求真实海外 IP。 | 较高，若未配置加密 DoH 且规则需要 IP 判断，极易泄露。 |
| **常见冲突场景** | 1. 公司 VPN / 内网域名无法连通；<br>2. 某些游戏反作弊校验真实 IP 报错；<br>3. 浏览器/系统缓存了旧假 IP，关掉代理后短期打不开网页。 | 1. 面对已经被本地污染的域名，若未配置远程 DoH 依然可能拿到假 IP 导致连接失败。 |

### 解决 Fake-IP 冲突的实战技巧：`fake-ip-filter`

很多时候你并不需要为了个别软件彻底放弃好用的 Fake-IP，只需要把冲突的域名放进 **`fake-ip-filter`（Fake-IP 白名单）**，让这些特定域名直接返回真实 IP 即可。常见必须放行的场景包括：
1. **Windows/macOS 网络连通性检测域名**（如 `msftconnecttest.com`、`captive.apple.com`）：如果不放行，系统托盘会显示“无 Internet 访问”小地球图标！
2. **NTP 时间同步域名**（如 `ntp.aliyun.com`、`time.windows.com`）：如果不放行，系统校时可能异常。
3. **局域网与企业内网域名**（如 `*.lan`、`*.local`、`*.internal`、`*.corp.example.com`）。
4. **STUN/P2P 联机与游戏服务**（如 `stun.*`、Steam/PlayStation/Xbox 联机域名）。

---

## 三、Mihomo / Clash 最佳 DoH 分流配置模板

为了彻底消除明文 DNS 污染与国内外 CDN 倒挂（国内站慢、国外站泄露），核心原则是：**“国内域名用国内 DoH（阿里/腾讯），海外域名用 DoH 或交由代理节点远程解析，且开启 `respect-rules` 确保 DNS 查询本身不死锁”**。

以下是一份经过生产验证的 `dns` 配置片段，可直接用于 Clash Verge Rev / Mihomo Party 的覆写配置（Merge）中：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false # 若本地宽带无稳定 IPv6 或机场不支持，建议关闭避免解析卡顿
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 核心：跳过必须拿到真实 IP 的系统、内网、游戏及 NTP 域名
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "xbox.*.*.microsoft.com"
    - "+.srv.nintendo.net"
    - "+.battlenet.com.cn"

  # 1. 用于解析 DoH 域名本身的基础纯 IP DNS（必须为国内可靠 IP）
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29

  # 2. 代理节点自身域名（如中转入口域名）使用的 DNS，防止机场节点解析走代理死锁
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 3. 默认域名解析服务器（建议与 nameserver-policy 配合使用）
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 4. 关键分流策略：明确指定国内与海外域名的各自解析路径
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
    "geosite:geolocation-!cn":
      - "https://1.1.1.1/dns-query#PROXY"
      - "https://dns.google/dns-query#PROXY"
```

### 这份配置背后的工程逻辑（为什么这样写才不卡）：

1. **`default-nameserver` 必须填纯 IP**：因为 `dns.alidns.com` 本身也是域名，内核启动时必须先有纯 IP 的 `223.5.5.5` 把 DoH 域名解析出来，才能建立加密连接。千万不要在 `default-nameserver` 里填域名。
2. **`proxy-server-nameserver` 防止套娃死锁**：机场节点的中转入口域名必须通过直连国内 DoH 解析，如果它也去走代理节点解析，就会陷入“先有鸡还是先有蛋”的死循环。
3. **`nameserver-policy` 实现精准分流**：国内域名（`geosite:cn`）全部走阿里/腾讯 DoH，确保淘宝、B 站、网易云精准命中离你最近的省内 CDN；而海外域名（`geosite:geolocation-!cn`）通过 `#PROXY` 标记走代理通道请求 `1.1.1.1` / `dns.google` 的 DoH（如果启用了 Fake-IP，甚至在匹配规则阶段就已经直接由远程节点代为解析了），既防污染又防泄露。

---

## 四、常见边缘故障与修复命令

### 1. 关闭代理后，部分网站仍然打不开（Fake-IP 缓存残留）

由于 Fake-IP 返回给系统的 `198.18.0.x` 会被操作系统和浏览器缓存一段时间（TTL），当你突然退出代理客户端时，浏览器在接下来几十秒到几分钟内依然拿着 `198.18.0.x` 去直连，当然会超时。

**一键刷新各系统 DNS 缓存：**

```powershell
# Windows PowerShell / CMD
ipconfig /flushdns
```

```bash
# macOS
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

# Linux (systemd-resolved)
sudo resolvectl flush-caches
```
如果 Chrome 浏览器依然缓存了旧结果，可在地址栏输入 `chrome://net-internals/#dns`，点击 **`Clear host cache`** 按钮立即清空浏览器内部 DNS 缓存。

### 2. 开启 IPv6 导致的域名解析拖慢（AAAA 记录超时）

很多国内家庭宽带虽然分配了 IPv6 地址，但国际出口对 IPv6 路由支持极差，或者你的代理机场落地机本身不支持 IPv6。当客户端开启了 `ipv6: true` 时，系统会同时查询 `A`（IPv4）和 `AAAA`（IPv6）记录，只要有一个卡住或者返回了无法连通的 IPv6 地址，浏览器就会白等几秒钟才回退到 IPv4（Happy Eyeballs 机制退化）。
* **排查方法**：在 Clash 配置中暂时设置 `ipv6: false`，观察网页首屏打开速度是否瞬间变快。

### 3. 路由器旁路由场景下的 DNS 回环

如果你在家里使用 OpenWrt 旁路由（如 OpenClash）接管全屋 DNS，又在电脑本机同时开了 Clash Verge 的 TUN 模式，极易发生 **本机 1053 端口 -> 旁路由 53 端口 -> 死循环超时**。在单机运行桌面端代理时，建议将路由器 DHCP 下发的 DNS 保持为运营商默认或 `223.5.5.5`，避免双层 DNS 劫持叠加。

---

## 五、进阶排错：流媒体解锁异常、ChatGPT 报错与双栈（IPv4/IPv6）DNS 干扰

很多时候你的网页已经能打开，但一旦使用高风控服务（如 ChatGPT、Claude、Netflix、Disney+）或开发工具，就会遇到诡异的地域提示或加载失败，这背后往往也是 DNS 解析策略没有配合好。

### 1. 为什么节点明明是新加坡，ChatGPT 或 Netflix 却提示“地区不支持”？

现代流媒体和 AI 服务商不仅检查你最终出口 IP 的归属地，还会执行两项深度校验：
1. **EDNS Client Subnet（ECS）与递归 DNS 出口比对**：如果你在客户端配置里把海外域名交给了本地国内 DNS（或者配置了不当的本地 DoH）去解析，流媒体 CDN 看到的解析请求来源与中国大陆关联，就可能直接返回“仅限自制剧”或拒绝访问。
2. **节点落地机自身的 DNS 解锁配置**：很多优质机场（如边缘节点、极连云、光年梯等）会在落地机上配置专门的流媒体解锁 DNS。如果你在客户端的 `nameserver-policy` 里强行把 `netflix.com` 或 `openai.com` 在本地解析成了某个写死的 IP，**反而会绕过机场落地机的智能解锁分流**！
* **最佳实践**：在 `Fake-IP` 模式下，所有匹配到代理规则（`PROXY`）的海外域名，客户端根本不需要在本地向 `1.1.1.1` 或 `8.8.8.8` 解析出真实 IP，而是直接把**域名字符串**通过加密隧道发给远程节点，让节点落地机在当地完成域名解析。这不仅速度最快，还能 100% 保留机场落地机自带的流媒体与 AI 解锁能力。

### 2. `sniffer`（域名嗅探）在对抗客户端硬编码 IP 请求中的作用

部分手机 App（如早期版本的 Telegram、Twitter、YouTube 客户端）或某些智能电视盒子，为了防止本地 DNS 污染，会在程序内部直接写死服务器的 IP 地址（例如直接向 `149.154.167.50` 发起 TLS 连接），完全不走系统的 DNS 查询。

如果只依赖域名规则，这种“纯 IP 发起的 HTTPS 请求”无法命中 `DOMAIN-SUFFIX` 规则。此时只需在 Mihomo 配置中开启 **`sniffer`（流量嗅探）**，内核就会从 TCP 握手的 TLS ClientHello 数据包中提取出真实的 `SNI（Server Name Indication）` 域名，并重新放回规则引擎匹配：

```yaml
sniffer:
  enable: true
  parse-pure-ip: true # 对纯 IP 连接强制嗅探 TLS SNI 域名
  sniff:
    HTTP:
      ports: [80, 8080-8880]
      override-destination: true
    TLS:
      ports: [443, 8443]
    QUIC:
      ports: [443, 8443]
  skip-domain:
    - "Mijia Cloud" # 跳过米家等国内物联网设备的私有协议防误判
    - "+.push.apple.com"
```
开启 `sniffer` 后，哪怕客户端绕过了 DNS 直接连 IP，依然能精准分流并避免 DNS 泄露。

### 3. 测试 DoH 服务器本身是否被本地宽带阻断

在配置 `nameserver` 时，有些用户发现填入 `https://dns.google/dns-query` 后所有网站都打不开了。原因很简单：**`dns.google` 和 `1.1.1.1` 在国内很多地区已经被直接阻断或干扰**！如果你把一个在国内直连不通的 DoH 地址放进了默认的直连 `nameserver` 列表里，每一次国内域名解析都会先等它超时几秒钟。
* **正确原则**：直连使用的 `default-nameserver` 和国内组 `nameserver` **必须使用国内大厂提供的公共 DoH**（如阿里 `https://dns.alidns.com/dns-query`、腾讯 `https://doh.pub/dns-query`），且定期在终端用 `curl -I https://dns.alidns.com/dns-query` 验证其 HTTP 200 连通性。

### 4. `nameserver` 与 `fallback` 机制在现代 Mihomo 内核中的演进

很多网上流传的旧版 Clash 配置里还保留着 `fallback` 和 `fallback-filter` 字段，但在新版 Mihomo（Clash.Meta）内核中，**配合 `respect-rules: true` 与 `nameserver-policy` 是比传统 `fallback` 更清晰、更低延迟的方案**。传统 `fallback` 会同时向两组 DNS 并发请求并比对 GeoIP，不仅浪费查询流量，在遇到部分海外 CDN 在国内也有节点时容易误判；而 `nameserver-policy` 直接在发起查询前就根据域名所属 `geosite` 决定去向，既杜绝了多余的并发请求，又能配合 `proxy-server-nameserver` 彻底避免节点域名解析死锁。

---

## 六、DNS 故障自查清单

1. [ ] **确认没有 DNS 泄露**：访问 `ipleak.net` 确认开启代理后不会出现国内宽带 DNS。
2. [ ] **核对国内 CDN 命中**：开启代理后用 `ping bilibili.com` 或在网页检查视频加载，若变慢请检查 `nameserver-policy` 是否将 `geosite:cn` 指向了国内 DoH。
3. [ ] **排查 Fake-IP 冲突**：若遇到公司内网、游戏大厅、或系统网络图标误报“无网络”，检查是否已将对应域名加入 `fake-ip-filter`。
4. [ ] **关闭浏览器自带 DoH**：在 Chrome/Edge 设置中关闭“使用安全 DNS”，避免浏览器绕过代理客户端直接解析域名导致规则失效。
5. [ ] **退出后清缓存**：异常退出或关闭 Fake-IP 后若个别网页报错，执行 `ipconfig /flushdns` 并清理浏览器 DNS 缓存。
