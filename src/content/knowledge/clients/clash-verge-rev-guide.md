---
title: Clash Verge Rev 完整教程：安装、订阅导入、TUN 模式与分流规则
seoTitle: Clash Verge Rev 完整教程：安装、订阅导入、TUN 模式与分流规则｜梯子之家
description: 全面讲解 Clash Verge Rev 在 Windows、macOS 与 Linux 下的安装配置、订阅导入、Service Mode 与 TUN 虚拟网卡开启、覆写脚本编写及常见故障排查。
category: clients
directAnswer: Clash Verge Rev 是目前桌面端最主流的开源代理客户端之一，基于 Tauri 框架构建并内置 Mihomo（原 Clash.Meta）内核。新手安装后只需导入机场订阅、开启“系统代理”即可满足浏览器日常使用；若需让命令行终端、游戏或不支持系统代理的桌面软件走代理，则需在设置中安装服务模式并开启 TUN 虚拟网卡模式。
updatedAt: "2026-12-13"
tags:
  - Clash Verge Rev
  - 桌面端客户端
  - TUN 模式
  - Mihomo
  - 分流规则
faqs:
  - q: Clash Verge Rev 和原版 Clash Verge、Clash for Windows 有什么区别？
    a: Clash for Windows 与原版 Clash Verge 均已停止维护。Clash Verge Rev 是社区接手后的活跃分支，采用更轻量的 Tauri 框架与 WebView2，默认集成支持 VLESS Reality、Hysteria2 等新协议的 Mihomo 内核，安全性与维护频率远高于旧版客户端。
  - q: 为什么开启了系统代理，终端（CMD/PowerShell）或部分软件依然无法联网？
    a: 系统代理仅对遵守操作系统 HTTP/SOCKS 代理环境变量的应用生效（如主流浏览器）。命令行工具、Docker、游戏客户端等通常会忽略系统代理，此时需要安装“服务模式（Service Mode）”并开启“TUN 模式”，在网卡层接管全部流量。
  - q: 开启 TUN 模式后电脑完全断网或国内网站极慢怎么办？
    a: "这通常是 DNS 劫持冲突或路由回环所致。请检查配置文件中的 DNS 设置是否开启了 `enable: true` 与 `enhanced-mode: fake-ip`，并确保 Clash Verge Rev 的“系统代理”不要与第三方杀毒软件或校园网认证客户端的虚拟网卡发生路由表冲突。"
  - q: 订阅导入失败提示“格式错误”或“无法解析”如何处理？
    a: 请确认复制的是 Clash/Mihomo 专用订阅链接，而非 V2Ray 或通用 Base64 链接；若机场仅提供通用订阅，需在导入前确认链接是否包含有效的 YAML 节点结构，或在机场后台切换为 Clash 订阅格式后重试。
relatedLinks:
  - label: 客户端下载与选型总览
    href: /clients/
  - label: Mihomo 内核配置与 DNS 机制详解
    href: /knowledge/clients/mihomo-core-guide/
  - label: 边缘节点 IPLC 专线测评
    href: /brands/bianyuanjiedian/
  - label: 常见连接故障排查指南
    href: /troubleshooting/
---

## 一、Clash Verge Rev 的定位与架构演进

在 Clash for Windows 宣布停更以及原版 Clash Verge 归档之后，**Clash Verge Rev** 迅速成为 Windows、macOS 和 Linux 桌面平台事实上的标准图形化代理客户端。它并非简单的界面套壳，而是一个基于 **Tauri** 框架构建的跨平台工程应用：前端采用轻量级 Web 技术栈渲染界面，在 Windows 上直接调用系统内置的 Microsoft Edge WebView2，在 macOS 上调用 WKWebView，因此安装包体积远小于基于 Electron 的传统客户端，常驻内存占用也显著降低。

在核心转发引擎方面，Clash Verge Rev 默认集成并持续跟进 **Mihomo（原 Clash.Meta）** 内核。这意味着它原生具备对现代主流代理协议的完整支持，包括但不限于 Shadowsocks（含 2022 规范）、VMess、Trojan、VLESS（含 XTLS-Vision 与 Reality）、Hysteria2、TUIC v5 以及 WireGuard。对于使用诸如**边缘节点**（IPLC 专线服务，¥22/月起且全节点 1x 倍率）或**极连云**、**光年梯**等支持新协议的机场用户而言，无需再手动替换内核文件即可直接解析最新的订阅配置。

| 特性维度 | Clash Verge Rev | 原版 Clash Verge | Clash for Windows |
| --- | --- | --- | --- |
| 维护状态 | 社区持续活跃更新 | 已归档停止维护 | 已停止维护 |
| 底层框架 | Tauri（Rust + 系统 WebView） | Tauri | Electron（自带 Chromium） |
| 默认内核 | Mihomo（Clash.Meta） | Clash Premium / Meta | Clash Premium |
| 新协议支持 | 原生支持 VLESS/Reality/Hy2 | 依赖手动更换旧内核 | 不支持 VLESS 与 Hysteria2 |
| 覆写能力 | 支持全局 Merge 与 JS Script | 仅基础 Merge | Mixin / Parser |

---

## 二、多平台安装与初始化检查清单

在开始配置之前，确保从官方开源仓库（GitHub Release）获取安装包，切勿从搜索引擎广告或第三方不明网盘下载来路不明的整合包，以防订阅链接泄露或植入恶意劫持规则。

### 1. Windows 平台安装要点

Windows 用户通常会在 Release 页面看到 `setup.exe` 安装版与 `portable.zip` 便携版两种格式，以及 `x64` 与 `arm64` 两种架构：

- **常规桌面 PC / 笔记本（Intel 或 AMD 处理器）**：选择 `Clash.Verge_x.x.x_x64-setup.exe`。
- **WebView2 运行时检查**：Windows 11 默认自带 WebView2；若在精简版 Windows 10 上双击无法打开界面，请先前往微软官网下载安装 **Edge WebView2 Evergreen Standalone Installer**。
- **安装路径与权限建议**：避免将软件安装在包含中文或空格的复杂路径中；若后续需要使用 TUN 虚拟网卡模式，建议不要将便携版放在受 UAC 严格限制的 `C:\Program Files` 下导致配置无法写入，放在常规用户目录或独立盘符（如 `D:\Tools\ClashVerge\`）最为稳妥。

### 2. macOS 平台安装要点

macOS 区分芯片架构，下载前点击屏幕左上角苹果图标选择“关于本机”核对芯片类型：

- **M1 / M2 / M3 / M4 系列芯片**：下载 `aarch64.dmg` 安装包。
- **旧款 Intel 处理器 Mac**：下载 `x64.dmg` 安装包。
- **首次打开“已损坏”或“无法验证开发者”处理**：将应用拖入 `Applications`（应用程序）文件夹后，由于未经过苹果公证签名，系统 Gatekeeper 会拦截启动。此时打开“终端（Terminal）”，执行以下命令移除隔离属性即可正常开启：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

### 3. Linux 平台安装要点

Linux 桌面用户可根据发行版选择 `.deb`（Ubuntu/Debian）或 `.AppImage` 通用包。若使用 AppImage 格式，需先赋予可执行权限：

```bash
chmod +x Clash.Verge_*.AppImage
./Clash.Verge_*.AppImage
```

在 Wayland 桌面环境下若遇到界面黑屏或渲染异常，可尝试在启动时附加环境变量 `WEBKIT_DISABLE_DMABUF_RENDERER=1` 来关闭硬件 DMABUF 渲染加速。

---

## 三、订阅导入、定时更新与节点测速策略

完成安装并启动 Clash Verge Rev 后，界面左侧导航栏包含“代理（Proxies）”、“订阅（Profiles）”、“连接（Connections）”、“规则（Rules）”、“日志（Logs）”、“测试（Test）”与“设置（Settings）”。

### 1. 标准订阅导入流程

1. 登录你所使用的机场控制面板（例如**边缘节点**、**速界**或**可信云**用户后台），在“一键导入”或“订阅地址”区域复制 **Clash 专用订阅链接**。
2. 切换到 Clash Verge Rev 的 **订阅（Profiles）** 页面，将链接粘贴到顶部的 URL 输入框中，点击右侧的 **导入（Import）** 按钮。
3. 导入成功后，卡片列表中会出现一个新的配置文件。**务必点击该卡片使其处于高亮选中（激活）状态**，否则内核不会加载其中的节点信息。
4. 右键点击订阅卡片，选择 **设置（Settings）**，建议将 **更新间隔（Update Interval）** 设置为 `720` 或 `1440` 分钟（即 12 或 24 小时自动拉取一次最新节点列表），避免节点 IP 变更或端口轮换后本地失效。

> **重要提示**：部分机场的后端会根据客户端 `User-Agent` 下发不同格式的配置文件。如果导入时提示 `YAML parse error`，右键订阅卡片打开设置，将 `User-Agent` 字段显式修改为 `clash-verge/v2.0.0` 或 `mihomo` 后再次点击更新。

### 2. 代理模式与测速机制解析

切换到 **代理（Proxies）** 页面，顶部通常有三个核心运行模式开关：

- **规则（Rule）**：日常默认模式。软件根据内置的分流规则判断流量去向——国内网站与局域网直连（DIRECT），境外常用服务、AI 工具与流媒体走代理节点，广告域名直接拦截（REJECT）。
- **全局（Global）**：所有网络请求强制通过 `GLOBAL` 策略组指定的节点转发。仅在排查分流规则是否漏掉某个冷门域名时临时使用，日常开启会导致访问国内网站绕远路变慢且消耗大量流量。
- **直连（Direct）**：所有流量不经过代理服务器直接发出，相当于临时关闭代理功能。

在节点测速方面，点击策略组右上角的闪电图标即可发起延迟测试。Clash Verge Rev 使用的是 **URL-Test（真实 HTTP 握手延迟测试）**，默认向 `http://www.gstatic.com/generate_204` 发起一次完整的代理链路请求并返回耗时（单位 ms）。这与单纯的 ICMP Ping 截然不同：ICMP Ping 只测本地到中转入口服务器的物理延迟，而 URL-Test 反映的是“本地 -> 入口 -> 专线/公网 -> 落地节点 -> 目标测试站点”的全链路真实响应时间。对于 IPLC 专线节点（如边缘节点），URL-Test 通常稳定在 40ms–120ms 之间；若显示 `Timeout`，则说明节点已失联、账户流量耗尽或本地系统时间误差超过 90 秒（VMess/VLESS 等协议对时间戳校验极为严格）。

---

## 四、系统代理与 TUN 虚拟网卡模式深度解析

很多用户装好软件、选好节点后发现浏览器可以访问外部网页，但打开终端运行 `git clone`、`pip install`，或者启动 Steam、Docker、Python 脚本调用 OpenAI API 时却全部超时。这源于两种流量接管机制的本质差异。

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式（TUN Mode） |
| --- | --- | --- |
| 工作层级 | 应用层（修改 OS 注册表/网络偏好中的 HTTP/SOCKS 地址） | 网络层（创建虚拟网卡，在系统路由表层拦截 IP 数据包） |
| 生效范围 | 仅限主动读取系统代理环境变量的软件（浏览器等） | 几乎全部应用程序（终端、游戏、UWP 应用、WSL2 等） |
| UDP 流量支持 | 极弱（多数应用不通过 HTTP 代理转发 UDP） | 完整支持（可转发游戏 UDP、QUIC、DNS 请求） |
| 权限要求 | 普通用户权限即可开启 | 需要管理员权限或安装 Service Mode 后台服务 |
| 性能与排错 | 资源开销极低，开关即生效 | 需注意与杀毒软件、公司 VPN 或校园网的路由冲突 |

### 1. 开启系统代理（轻量日常方案）

进入左侧 **设置（Settings）** 页面，找到 **系统代理（System Proxy）** 开关并将其打开。此时软件会在本地监听混合端口（默认为 `7897`，同时支持 HTTP 与 SOCKS5 协议），并将操作系统的代理设置指向 `127.0.0.1:7897`。

如果在终端中临时需要让命令行走系统代理而不开启 TUN 模式，可以在 PowerShell 或 Bash 中直接注入环境变量：

```bash
# Linux / macOS Bash/Zsh 临时代理
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"
```

```powershell
# Windows PowerShell 临时代理
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

### 2. 安装 Service Mode 并开启 TUN 模式（全局接管方案）

为了避免每次开启 TUN 模式都弹出 UAC 管理员权限确认框，或者解决普通权限下无法创建虚拟网卡的问题，Clash Verge Rev 提供了 **服务模式（Service Mode）**：

1. 进入 **设置（Settings）** -> **Clash 设置** 区域，找到 **服务模式（Service Mode）** 右侧的小盾牌图标并点击。
2. 点击 **安装（Install）**，在弹出的系统管理员授权窗口中点击确认。等待几秒后，盾牌图标变为绿色且状态显示为已安装（Installed），同时内核会自动重启以服务权限运行。
3. 返回设置主面板，打开 **TUN 模式（TUN Mode）** 开关。此时系统网络连接中会出现一块名为 `Meta` 或 `Mihomo` 的虚拟网卡。

开启 TUN 模式后，建议点击 **TUN 模式** 右侧的齿轮设置图标，核对以下关键参数：
- **栈模式（Stack）**：Windows 推荐选择 `mixed`（混合栈，兼顾 TCP 高吞吐与 UDP 兼容性）或 `gvisor`；macOS 与 Linux 推荐 `system` 或 `mixed`。
- **自动路由（Auto Route）**：保持开启，由内核自动向操作系统注入默认路由与回环绕行路由。
- **严格路由（Strict Route）**：当开启普通 TUN 模式后仍发现有极少数软件绕过代理直连（如部分强制绑定物理网卡的客户端）时开启此项；但若本机同时运行局域网共享或虚拟机桥接网络，严格路由可能会阻断局域网通信，需按需切换。
- **自动检测接口（Auto Detect Interface）**：保持开启，防止数据包在虚拟网卡与物理网卡之间形成死循环。

---

## 五、分流规则、覆写（Merge / Script）与 DNS 防泄露实战

多数机场下发的订阅配置已经包含了基础分流规则，但随着个人需求增加（例如需要将特定工作域名强制走新加坡节点、屏蔽特定应用更新、或为 Claude/ChatGPT 指定干净的住宅/原生 IP 节点），直接修改机场原始订阅文件会在下次更新订阅时被覆盖。Clash Verge Rev 提供的 **全局扩展配置（Merge）** 与 **全局扩展脚本（Script）** 正是为了解决这一痛点——它们会在每次订阅加载或更新后自动叠加生效。

### 1. 使用全局扩展配置（Merge）追加自定义规则

在 **订阅（Profiles）** 页面，右键点击底部的 **全局扩展配置（Global Extend Config）** 或针对单个订阅选择 **扩展配置**，写入 YAML 片段。例如，以下配置演示了如何将特定的开发域名与 AI 服务强制分配至指定策略组，并在 `prepend-rules`（前置规则，优先级高于机场默认规则）中生效：

```yaml
# 全局扩展配置 Merge 示例
prepend-rules:
  # 强制公司内网域名直连，防止走代理导致访问失败
  - DOMAIN-SUFFIX,internal.company.com,DIRECT
  # 强制 Claude 与 OpenAI API 走指定的纯净节点组
  - DOMAIN-SUFFIX,anthropic.com,🤖 AI专用
  - DOMAIN-SUFFIX,claude.ai,🤖 AI专用
  - DOMAIN-SUFFIX,openai.com,🤖 AI专用
  # 拦截部分软件的后台遥测上传
  - DOMAIN-KEYWORD,telemetry,REJECT
```

### 2. 使用全局扩展脚本（Script）自动化重构策略组

如果你希望在任意机场订阅导入后，自动生成一个名为 `🤖 AI专用` 的策略组并筛选出所有日本/新加坡/美国节点，同时强制开启防 DNS 泄露的 Fake-IP 配置，可以使用 JavaScript 编写 **全局扩展脚本（Global Extend Script）**：

```javascript
// Clash Verge Rev 全局扩展脚本示例
function main(config) {
  // 1. 强制规范化 DNS 配置，防止本地 ISP DNS 污染与泄露
  config.dns = {
    enable: true,
    listen: "0.0.0.0:1053",
    ipv6: false,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "fake-ip-filter": [
      "*.lan",
      "*.local",
      "localhost.ptlogin2.qq.com",
      "+.msftconnecttest.com",
      "+.msftncsi.com",
      "ntp.*.com",
      "time.*.com"
    ],
    "default-nameserver": ["223.5.5.5", "119.29.29.29"],
    nameserver: [
      "https://doh.pub/dns-query",
      "https://dns.alidns.com/dns-query"
    ],
    fallback: [
      "https://1.1.1.1/dns-query",
      "https://dns.google/dns-query"
    ],
    "fallback-filter": {
      geoip: true,
      "geoip-code": "CN",
      ipcidr: ["240.0.0.0/4"]
    }
  };

  // 2. 自动从现有节点中筛选美/日/新节点，构建 AI 专用策略组
  const proxies = config.proxies || [];
  const aiNodes = proxies
    .filter((p) => /美国|US|日本|JP|新加坡|SG/i.test(p.name))
    .map((p) => p.name);

  if (aiNodes.length > 0) {
    config["proxy-groups"] = config["proxy-groups"] || [];
    config["proxy-groups"].unshift({
      name: "🤖 AI专用",
      type: "select",
      proxies: aiNodes
    });

    config.rules = config.rules || [];
    config.rules.unshift(
      "DOMAIN-SUFFIX,openai.com,🤖 AI专用",
      "DOMAIN-SUFFIX,chatgpt.com,🤖 AI专用",
      "DOMAIN-SUFFIX,anthropic.com,🤖 AI专用",
      "DOMAIN-SUFFIX,claude.ai,🤖 AI专用"
    );
  }

  return config;
}
```

保存该脚本并在“订阅”页面开启“全局扩展脚本”开关后，无论你切换到哪家机场的订阅，DNS 防泄露参数与 AI 分流组都会自动注入且不会在订阅更新时丢失。

---

## 六、常见故障排查与性能调优

在实际使用中，多数连接异常并非机场节点本身宕机，而是本地网络环境与客户端设置冲突所致。以下为高频故障的标准化排查路径：

1. **退出软件后浏览器彻底断网**：这是典型的“系统代理残留”问题。若在开启系统代理的状态下直接强制结束进程或电脑意外断电，Windows 注册表中的代理地址未被清空。解决方法：重新打开 Clash Verge Rev，开启再关闭一次“系统代理”；或按 `Win + I` 打开系统设置 -> 网络和 Internet -> 代理 -> 手动关闭“使用代理服务器”。
2. **开启 TUN 模式后国内网银、校园网认证页面无法打开**：校园网认证或企业内网依赖真实物理局域网 IP 通信，而 Fake-IP 模式会将域名解析为 `198.18.0.x` 保留地址。解决方法：将认证域名（如 `auth.school.edu.cn`）加入 `fake-ip-filter` 列表中，并添加一条 `DOMAIN-SUFFIX,school.edu.cn,DIRECT` 直连规则。
3. **连接列表显示大量连接但网页一直转圈**：打开左侧 **日志（Logs）** 页面，将日志等级切换为 `Info` 或 `Warning`。若看到大量 `dial tcp ... i/o timeout` 或 `EOF`，说明当前选中的落地节点已失效或被阻断；若看到 `certificate signed by unknown authority` 或时间戳校验错误，立即同步操作系统时间。
4. **本地端口被占用导致内核启动失败**：Clash Verge Rev 默认监听 `7897`（混合端口）与 `9097`（外部控制端口）。如果本机同时安装了其他代理软件或开发服务占用了这些端口，可在 **设置 -> Clash 设置 -> 混合端口** 中将其修改为如 `17897` 等冷门高位端口并重启内核。
5. **高负载下载时内存占用升高**：在 **设置 -> 内核管理** 中确认当前使用的是最新稳定版 Mihomo 内核；同时在 **连接（Connections）** 页面避免长期开启不必要的全量数据包抓取，保持日志级别为 `Warning` 或 `Error` 可大幅降低前端界面渲染开销。
