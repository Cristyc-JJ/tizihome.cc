---
title: Surge 与 Quantumult X 基础使用：Apple 生态策略组与分流入门
seoTitle: Surge 与 Quantumult X 基础使用：Apple 生态策略组与分流入门｜梯子之家
description: 面向苹果生态进阶用户的 Surge（iOS/macOS）与 Quantumult X（圈 X）入门指南，对比两者定位差异，详解配置文件结构、策略组编排、远程分流引用与常见排查。
category: clients
directAnswer: Surge 与 Quantumult X（简称“圈 X”）是 Apple 生态中最具代表性的两款旗舰级网络工具。Quantumult X 主打高性价比的移动端（iOS/iPadOS）分流与轻量脚本重写；Surge 则横跨 iOS 与 macOS，具备完整的网络调试面板、Mac 增强网关模式与 Ponte 异地组网能力，两者均通过高度模块化的策略组（Policy Group）实现精细化流量治理。
updatedAt: "2026-12-13"
tags:
  - Surge
  - Quantumult X
  - 苹果生态
  - 策略组
  - 分流规则
faqs:
  - q: 已经有了 Shadowrocket（小火箭），还有必要购买 Surge 或 Quantumult X 吗？
    a: 如果只是日常刷网页、看视频，Shadowrocket 完全够用。但如果你需要高度定制化的多机场自动测速/故障转移策略组、精细化的域名分流与去广告脚本（Rewrite/Script），或者在 Mac 上需要极低延迟、支持局域网网关接管的专业调试工具，Quantumult X 与 Surge 会带来显著更好的体验。
  - q: Surge 和 Quantumult X 各自的价格与授权方式有什么区别？
    a: 两者均需外区 Apple ID 购买。Quantumult X 属于买断制（约 7.99 美元），仅支持 iOS/iPadOS 与 M 芯片 Mac 兼容运行；Surge 则采用按功能授权模式，Surge iOS 与 Surge Mac 分别计费且定价较高（Pro 版通常为数十美元），适合对网络质量与开发调试有极高要求的专业用户。
  - q: 为什么机场的 Clash 订阅链接无法直接导入 Surge 或 Quantumult X？
    a: 三者使用的配置文件语法完全不同（Clash 为 YAML，Surge 与 QX 为各自专有的 INI 风格段落文本）。导入时必须在机场后台选择对应的“Surge 订阅”或“Quantumult X 订阅”链接，或借助 Sub-Store 等工具进行格式转换。
  - q: Quantumult X 导入机场订阅后，为什么所有节点都连不上或提示认证失败？
    a: 请检查机场节点是否使用了 Quantumult X 暂不支持的极新协议（部分旧版本或特定传输如 VLESS Reality / Hysteria2 在 QX 与 Surge 中的支持进度不同）。建议查看机场文档确认客户端兼容性，或优先选用 Trojan、Shadowsocks 等通用性极高的协议节点。
relatedLinks:
  - label: Shadowrocket 小火箭入门教程
    href: /knowledge/clients/shadowrocket-guide/
  - label: 苹果与桌面端客户端选型总览
    href: /clients/
  - label: 边缘节点 IPLC 专线苹果端配置
    href: /brands/bianyuanjiedian/
  - label: 常见代理故障排查手册
    href: /troubleshooting/
---

## 一、Apple 生态双雄：Surge 与 Quantumult X 的定位差异

在 iOS、iPadOS 与 macOS 构成的苹果生态中，代理工具的演进早已超越了简单的“翻墙开关”，发展成了集**智能分流、网络抓包、HTTP 重写、去广告脚本与局域网网关**于一体的网络工程套件。其中，**Surge** 与 **Quantumult X（中文圈俗称“圈 X”）** 是最受资深玩家与开发者推崇的两款旗舰应用。

| 对比维度 | Quantumult X（圈 X） | Surge（iOS / Mac） |
| --- | --- | --- |
| 适用平台 | iOS / iPadOS（可在 M 系列 Mac 上以 iPad 兼容模式运行） | 原生支持 iOS / iPadOS / macOS / Apple TV |
| 授权模式 | App Store 一次性买断（约 7.99 美元） | 高级版买断 + 可选年度功能订阅更新（定位专业高端） |
| 核心强项 | 极具美感的 UI、丰富的开源分流/重写脚本生态、极高性价比 | 工业级网络稳定性、完整 HTTP/HTTPS 调试、Mac 增强网关与 Ponte 组网 |
| 协议兼容性 | Shadowsocks、VMess、Trojan、VLESS（部分版本逐步跟进） | Shadowsocks、VMess、Trojan、Snell、TUIC、Hysteria2 等 |
| 学习曲线 | 中等（适合愿意折腾分流图标与重写规则的进阶用户） | 较陡峭（功能极其强大，概念贴近专业网络工程） |

如果你的核心诉求是在 iPhone 上花几十元人民币获得优雅的分流界面和丰富的社区规则，**Quantumult X** 是性价比极高的选择；如果你同时重度使用 Mac 和 iPhone，且需要如**边缘节点**（IPLC 专线服务，¥22/月起，全节点 1x 倍率）等高稳线路搭配 Mac 增强模式做局域网旁路由网关，**Surge** 则是无可替代的生产力工具。

---

## 二、Quantumult X 基础配置与策略组入门

Quantumult X 的配置体系围绕一个完整的 `.conf` 文本文件展开（也可通过图形化界面逐项增删）。理解其四大核心区块，就能轻松驾驭圈 X 的全部基础分流能力。

### 1. 导入机场节点与远程配置文件

打开 Quantumult X 后，点击右下角的 **风车图标** 进入设置页面：
1. **添加节点资源（节点订阅）**：找到 **节点 -> 引用（订阅）**，点击右上角 `+` 号，填入机场提供的 **Quantumult X 专用节点订阅 URL**（注意：部分机场会区分“完整配置订阅”和“纯节点订阅”，建议新手先用懒人完整配置，进阶后再分离“远程节点订阅 + 本地分流框架”）。
2. **开启节点更新与测速**：保存订阅后向左滑动或点击更新即可拉取节点列表。在首页长按节点图标可触发测速。

### 2. 圈 X 配置文件的核心区块解析

一份标准的 Quantumult X 配置文件采用 `[Section]` 分段格式，核心包括：
- `[general]`：全局开关（DNS 服务器、网络并发、测速 URL 等）。
- `[policy]`：策略组定义（决定如何对不同地区的节点进行自动测速、手动切换或故障转移）。
- `[server_remote]`：远程节点订阅链接（自动更新机场节点）。
- `[filter_remote]` / `[filter_local]`：分流规则（决定哪些域名走哪个策略组，哪些走直连 `direct` 或拦截 `reject`）。

```ini
[general]
# 指定国内加密 DNS 与公共 DNS，防止域名解析污染与国内 CDN 绕路
server_check_url = http://www.gstatic.com/generate_204
dns_exclusion_list = *.cmpassport.com, *.jegotrip.com.cn, *.icitymobile.mobi, *.pingan.com.cn
geo_location_checker = http://ip-api.com/json/?lang=zh-CN, https://raw.githubusercontent.com/KOP-XIAO/QuantumultX/master/Scripts/IP_API.js

[policy]
# 1. 总控手动选择策略组，内置图标与子策略组引用
static = 🚀 节点选择, direct, ⚡ 自动测速, 🇭🇰 香港节点, 🇺🇸 美国AI专用

# 2. 自动测速策略组：每隔 600 秒测速，差值容限 50ms
url-latency-benchmark = ⚡ 自动测速, server-tag-regex=.*, check-interval=600, tolerance=50

# 3. 按地区正则筛选节点：仅保留名称中包含 HK/香港 的节点
available = 🇭🇰 香港节点, server-tag-regex=(香港|HK|HongKong)
static = 🇺🇸 美国AI专用, server-tag-regex=(美国|US|America)

[filter_local]
# 强制指定 AI 服务走美国策略组
host-suffix, openai.com, 🇺🇸 美国AI专用
host-suffix, chatgpt.com, 🇺🇸 美国AI专用
host-suffix, anthropic.com, 🇺🇸 美国AI专用
host-suffix, claude.ai, 🇺🇸 美国AI专用
# 国内常见后缀与局域网直连
host-suffix, cn, direct
geoip, cn, direct
final, 🚀 节点选择
```

在圈 X 的主界面中，你只需要长按右上角的策略图标，即可看到自己编排好的 `🚀 节点选择`、`🇺🇸 美国AI专用` 等分组，点击即可实时切换线路，且各业务互不干扰（例如看 YouTube 走香港低延迟专线，而 ChatGPT 始终锁定美国出口）。

### 3. 底部三态运行模式开关

Quantumult X 主界面右下角有一个类似色块/风车的运行模式切换按钮，对应三种核心状态：
- **分流模式（默认彩色图标）**：严格执行 `[filter_local]` 与 `[filter_remote]` 规则，国内直连、国外代理、广告拦截。
- **全部直连（Direct）**：所有流量不经过代理节点直接发出。
- **全部代理（Proxy）**：强制所有流量走选中的默认策略组（等同于全局代理，仅排错时临时使用）。

---

## 三、Surge（iOS / Mac）核心架构与策略组编排

如果说 Quantumult X 像一台精致的改装车，那么 **Surge** 就是一套完整的专业网络工作站。Surge 最大的特点是**“Profile（配置）高度可读、可视化编辑与文本编辑双向实时同步”**，并且支持在 Mac 上开启 **增强模式（Enhanced Mode）** 充当整个家庭局域网的旁路由网关。

### 1. 首次使用与基础配置结构

在 Surge iOS 或 Surge Mac 中导入机场提供的 **Surge 托管配置（Managed Profile）** 后，若想在此基础上自定义规则而不受托管更新覆盖，推荐使用 Surge 的 **Detached Profile（分离式本地配置）** 思路，将节点列表通过 `policy-path` 远程引用，本地完全掌控策略组与分流规则。

一份现代 Surge 配置文件的核心结构如下：

```ini
[General]
loglevel = notify
# 使用国内 DNS 解析直连域名，跳过局域网与苹果推送
dns-server = 223.5.5.5, 119.29.29.29, system
encrypted-dns-server = https://dns.alidns.com/dns-query, https://doh.pub/dns-query
skip-proxy = 127.0.0.1, 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local
bypass-system = true
# 开启智能测速与并发连接优化
internet-test-url = http://www.gstatic.com/generate_204
proxy-test-url = http://www.gstatic.com/generate_204
test-timeout = 5
ipv6 = false

[Proxy]
DIRECT = direct
REJECT = reject

[Proxy Group]
# 总控组
Proxy = select, Auto-HK, Fallback-Main, US-AI, DIRECT, policy-path=https://example.com/surge-nodes.txt

# 1. 香港自动优选（url-test）
Auto-HK = url-test, policy-path=https://example.com/surge-nodes.txt, policy-regex-filter=(香港|HK), interval=600, tolerance=50

# 2. 高可用故障转移组（fallback）：优先走香港自动组，全挂时才切新加坡
Fallback-Main = fallback, Auto-HK, policy-path=https://example.com/surge-nodes.txt, policy-regex-filter=(新加坡|SG)

# 3. AI 专用手动锁定组，避免 IP 跳动
US-AI = select, policy-path=https://example.com/surge-nodes.txt, policy-regex-filter=(美国|US)

[Rule]
# 引用外部标准化规则集（RULE-SET）
DOMAIN-SUFFIX,openai.com,US-AI
DOMAIN-SUFFIX,anthropic.com,US-AI
DOMAIN-SUFFIX,claude.ai,US-AI
RULE-SET,https://raw.githubusercontent.com/Loyalsoldier/surge-rules/release/cncidr.txt,DIRECT,no-resolve
GEOIP,CN,DIRECT
FINAL,Proxy,dns-failed
```

### 2. Surge 的两项杀手级特性

1. **FINAL 中的 `dns-failed` 参数**：这是 Surge 独有的经典工程设计。当规则走到末尾且域名在本地 DNS 解析失败（例如域名被污染或本地无网络返回）时，直接触发 `dns-failed` 策略将该域名交由 `Proxy` 远端代理去解析和连接，既避免了国内正常网站因 DNS 超时误入代理，又保证所有被屏蔽的境外域名稳稳走代理通道。
2. **Surge Mac 增强模式（Enhanced Mode）与网关模式**：在 Mac 端开启增强模式后，Surge 会接管系统虚拟网卡路由，使终端（Terminal）、Docker、Homebrew 以及虚拟机流量全部纳入分流体系；同时在“更多 -> 设为网关”后，同局域网内的 PS5、Switch、Apple TV 只需将网关和 DNS 指向这台 Mac 的局域网 IP，无需任何额外软路由硬件即可共享代理分流。

---

## 四、核心策略组类型横向对照与选型指南

无论是 Quantumult X 还是 Surge，策略组（Policy Group）都是实现智能化分流与高可用容灾的神经中枢。虽然两款软件的配置文件写法略有差异，但底层调度逻辑高度相通。下表汇总了两款客户端最常用的策略组类型及其适用场景：

| 策略组功能 | Quantumult X 关键词 | Surge 关键词 | 核心调度逻辑与最佳使用场景 |
| --- | --- | --- | --- |
| **手动选择** | `static` | `select` | 由用户手动指定出口节点，支持嵌套其他策略组，适合作为总控入口或锁定 AI 专用静态出口 |
| **自动测速优选** | `url-latency-benchmark` | `url-test` | 按设定周期并发测速并自动切换至延迟最低的节点，配合 `tolerance` 防抖阈值适合日常流媒体与浏览 |
| **可用性故障转移** | `available` | `fallback` | 严格按节点排列顺序探测，仅当首位主力节点失效时才顺延切换，适合“IPLC 专线主力 + 公网备用”架构 |
| **网络环境自适应** | 配合场景/脚本控制 | `ssid` | 根据当前连接的 Wi-Fi 名称（SSID）或蜂窝网络自动切换策略（如在公司自动直连、回家自动切代理） |
| **负载均衡** | `round-robin` | `load-balance` | 按轮询或哈希将请求分散至多个节点，适合多线程大文件下载，但切忌用于银行或 AI 账号防风控场景 |

在实际编排时，建议采用**“总控 `select` 组 -> 地区 `url-test` / `fallback` 子组 -> 具体机场节点”**的三层嵌套结构。例如为**边缘节点**的香港专线建立一个 `fallback` 组，将延迟最低、1x 倍率的主力节点排在第一位，将日本或新加坡节点作为第二顺位备用。这样既能保证平时稳定走最低延迟专线，又能在单条线路维护时实现秒级无感切换。

---

## 五、进阶特性初探：脚本重写、模块与从入门到迁移

当你已经熟练掌握了基础分流规则与策略组切换后，可以进一步探索两款工具各自最具特色的生态能力：

1. **Quantumult X 的重写（Rewrite）与远程分流引用（Filter Remote）**：
   圈 X 之所以在移动端拥有极高口碑，很大程度上归功于其丰富的 `[filter_remote]` 与 `[rewrite_local]` 生态。通过引用社区维护的远程分流列表，你可以无需手动维护上百行域名，只需在配置文件中贴入一条 HTTPS 规则链接并指定对应的策略组（例如将国际流媒体规则全部指向香港节点组）。此外，圈 X 的 Rewrite 功能允许用户对特定 HTTP 请求进行轻量级重定向（例如将手机端网页强制重定向为桌面版，或屏蔽特定信息流广告接口）。但切记**只使用来源透明、代码可读的轻量规则**，避免导入过度复杂的全量脚本导致续航下降或隐私风险。
2. **Surge 的模块（Module）与 Ponte 异地组网**：
   Surge 引入了“模块（`.sgmodule`）”概念，相当于把额外的功能补丁（如开启特定域名 MITM、注入增强 DNS 参数或切换实验性网络选项）独立封装成一个个可随时勾选开关的插件，彻底避免在主配置文件中反复增删改查而破坏原有结构。此外，如果你同时拥有多台苹果设备（例如家里放了一台常开电源的 Mac mini 或 Apple TV，外出时携带 iPhone 与 MacBook），Surge 内置的 **Ponte** 功能可以自动利用 iCloud 或节点打洞建立加密内网隧道，让你在外面也能直接通过局域网地址访问家中的 NAS、远程桌面或内部开发服务，无需购买公网 IP。

### 从 Shadowrocket 平滑迁移到 QX / Surge 的检查清单

如果你此前一直使用 Shadowrocket（小火箭），准备升级到 Quantumult X 或 Surge，可按以下步骤有序迁移，避免出现配置断档：
1. **核对机场订阅格式与协议兼容性**：登录机场控制面板，确认是否直接提供 Surge 或 Quantumult X 专用订阅链接，并核对你的主力节点协议（如 Trojan、Shadowsocks、VLESS 或 Hysteria2）在目标客户端当前版本中是否已原生支持。
2. **先跑通基础分流，再叠加高级功能**：初次导入时，先关闭所有去广告重写、MITM 解密和复杂脚本，确保基础的“国内直连、境外走代理、DNS 解析正常”全部跑通，测速与网页打开流畅后再逐步启用模块。
3. **精简规则集以保护 iOS 内存**：移动端切忌贪多求全，保持分流规则条数在合理范围内，定期清理不再使用的旧订阅与失效规则链接，确保网络扩展进程始终运行在健康低负载状态。

---

## 六、Apple 生态常见问题排查与最佳实践

1. **iCloud 同步导致多设备配置冲突**：
   Surge 与 Quantumult X 均支持通过 iCloud Drive 同步本地配置文件。如果你同时在 iPhone 和 Mac 上使用 Surge，切勿把 Mac 端带有“局域网网关”或庞大抓取日志的复杂配置直接覆盖到 iPhone 上，建议为移动端与桌面端分别建立独立命名的 `.conf` 文件，仅共享节点订阅与基础分流规则。
2. **为什么开启了代理后，部分国内银行 App 或政府政务 App 闪退或无法联网？**
   这类 App 通常内置了严格的 SSL Pinning（证书固定）检测或抗代理检测。首先确保**关闭了全局 MITM（中间人 HTTPS 解密）**，或将这些应用的域名加入 `[MITM]` 的 `skip-server-cert-verify` / `hostname` 排除列表中；其次确认它们对应的域名命中了 `DIRECT` 直连规则，没有经过代理隧道。
3. **规则集过大导致 iOS 后台隧道内存溢出**：
   与 Shadowrocket 相同，Surge iOS 和 Quantumult X 同样受限于苹果 50MB 的 `NEPacketTunnelProvider` 扩展内存上限。切忌盲目订阅动辄十万行的“全网最全去广告规则集”，尽量使用按分类精简的 `RULE-SET`（如仅保留 `AdLite` 轻量去广告、`OpenAI`、`Streaming` 与 `CN` 直连规则），即可在保持 100% 分流准确率的同时实现全天候稳如磐石的后台长连。
4. **节点测速正常但网页无法打开**：
   优先检查 `[General]` 中的 `dns-server` 是否填写了海外不可直连的纯 IP DNS（如 `8.8.8.8`）。在国内网络环境下，普通直连 DNS 必须包含国内可用地址（如 `223.5.5.5`、`119.29.29.29` 或 `system`），否则所有直连域名的解析都会陷入超时。

