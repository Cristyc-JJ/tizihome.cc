---
title: "连接成功但无法上网：系统代理残留、浏览器扩展冲突与路由修复"
seoTitle: "连接成功但无法上网：系统代理残留、浏览器扩展冲突与路由修复｜梯子之家"
description: "节点测速正常、显示已连接，但浏览器打不开任何网页（包括国内网站）？深度排查 Windows/macOS 系统代理残留、SwitchyOmega 等扩展抢占、PAC 脚本失效与虚拟网卡路由表错乱。"
category: "troubleshooting"
directAnswer: "代理显示“已连接且测速有延迟”却全网打不开（或只能上外网/只能上国内网），核心原因在于“客户端内核是通的，但操作系统的流量没有正确交给内核”。请按以下顺序排查：1. 核对系统代理开关状态及端口号是否与客户端一致，清理旧软件遗留的错误代理端口；2. 禁用 Chrome/Edge 中的 SwitchyOmega、广告拦截或双扩展代理插件，防止扩展覆盖系统设置；3. 检查当前处于 Rule（规则）还是 Global（全局）模式，若在 Global 模式下选了 DIRECT 或失效节点会导致全网断流；4. 若关闭代理后依然断网，需立即关闭系统代理开关并重置受损的网络路由表。"
updatedAt: "2026-12-13"
tags:
  - 无法上网
  - 系统代理残留
  - 浏览器扩展冲突
  - 路由修复
  - 规则模式
faqs:
  - q: "为什么关掉 Clash 之后，电脑连百度、微信都上不了了？"
    a: "这是典型的“系统代理残留”问题。Clash 开启系统代理时会修改 Windows 注册表或 macOS 网络设置，把流量指向 127.0.0.1:7890。如果软件异常闪退、被直接杀掉进程或关机前未正常关闭开关，系统依然会把所有网页请求发往已经关闭的 7890 端口，导致完全断网。手动关闭系统代理即可秒恢复。"
  - q: "微信、Steam 都能正常联网，只有 Chrome 浏览器打不开任何网页，是怎么回事？"
    a: "这是因为浏览器本身拥有比操作系统更高的代理控制优先级。大概率是你安装了 Proxy SwitchyOmega、各类免费 VPN 插件，或者某些插件篡改了浏览器的内置代理设置，把浏览器流量指向了一个并不存在的本地端口。进入浏览器扩展管理页禁用相关插件即可验证。"
  - q: "节点延迟只有 40ms，打开代理后国内网站秒开，但 Google、ChatGPT 一直转圈超时，是什么原因？"
    a: "这通常说明系统代理本身生效了，但出在策略组或 DNS 上：第一，检查你是否把全局（Global）或对应策略组误选为了 DIRECT（直连）；第二，部分中转节点虽然 ICMP/TCP 测试端口通畅，但落地机出口被目标站封锁或已欠费停机；第三，本地开启了浏览器安全 DNS（DoH）与客户端 Fake-IP 冲突。"
relatedLinks:
  - label: "DNS 污染与 Fake-IP 冲突排查"
    href: "/troubleshooting/"
  - label: "TUN 模式虚拟网卡故障修复"
    href: "/troubleshooting/"
  - label: "主流代理客户端下载与教程"
    href: "/clients/"
  - label: "边缘节点 IPLC 低延迟专线"
    href: "/brands/bianyuanjiedian/"
---

在实际使用代理工具的过程中，最让人困惑的一种故障莫过于：**客户端面板显示一切正常——节点测速绿油油的（50ms、80ms），开关也打开了，但一打开浏览器却提示 `ERR_CONNECTION_REFUSED`、`ERR_PROXY_CONNECTION_FAILED` 或无限转圈，甚至连百度、淘宝都打不开。**

要理解这个现象，必须明确代理工作的两段链路：
1. **后半段（客户端内核 -> 远程节点 -> 目标网站）**：测速有延迟，证明这半段大概率是通的。
2. **前半段（你的浏览器/App -> 操作系统网络栈 -> 客户端本地监听端口）**：一旦前半段断了，或者流量被指到了错误的端口，节点哪怕速度再快，你的电脑也寸步难行。

本文将从**系统代理设置、浏览器扩展优先级、客户端策略组误选、以及底层路由表损坏**四个维度，帮你彻底理清“连上了却上不了网”的全部症结。

---

## 症状分诊表：先看清楚“谁能上、谁不能上”

不同范围的断网，对应的底层病因截然不同。请先做 10 秒钟的症状分流：

| 具体表现 | 故障本质 | 对应排查章节 |
| :--- | :--- | :--- |
| **所有软件全断网**（百度打不开、微信也掉线），关掉代理或退出软件后依然断网 | 系统代理端口残留（指向了一个已关闭的端口），或异常退出未还原注册表/路由 | 第一节（系统代理清理） |
| **微信/QQ 能用，仅浏览器打不开任何网页**（报错 `ERR_PROXY_CONNECTION_FAILED`） | 浏览器扩展插件接管了代理，或浏览器启动参数/缓存冲突 | 第二节（浏览器与扩展冲突） |
| **国内网站正常，所有海外网站转圈超时** | 策略组选错（误选 DIRECT）、分流规则失效、或者所选节点仅前端通而落地机故障 | 第三节（策略组与分流模式） |
| **海外网站能打开，国内网站极慢或打不开** | 误开了“全局模式（Global）”导致国内流量绕道海外，或直连 DNS 异常 | 第三节 & 第四节 |
| **浏览器正常，但终端（Git/Python/Terminal）、游戏客户端连不上** | 命令行工具和部分 UWP/游戏不读取系统代理，需配置环境变量或开启 TUN 模式 | 第四节（环境变量与路由） |

---

## 一、系统代理残留与端口错配排查（最常见原因）

当你点击客户端里的“系统代理（System Proxy）”开关时，客户端其实是在帮你在操作系统底层写入一个地址（通常是 `127.0.0.1:7890` 或 `127.0.0.1:7897`）。

### 为什么会出现端口错配与残留？

1. **多客户端交替使用留下的“幽灵端口”**：比如你昨天卸载了监听 `7890` 的旧版 Clash for Windows，今天换成了监听 `7897` 的 Clash Verge Rev，但旧软件卸载前没关系统代理，或者新软件没有正确覆盖系统设置，系统依然傻傻地把流量往 `7890` 送。
2. **电脑直接断电、强制关机或软件崩溃**：客户端来不及执行退出清理钩子（Cleanup Hook），导致 `ProxyEnable = 1` 永远留在了系统注册表里。
3. **部分系统开启了“手动代理”的同时又挂了 PAC 脚本**：两个机制互相覆盖，导致实际生效的端口与客户端监听端口不一致。

### 各平台一键检测与清理命令

**Windows（PowerShell 检查真实生效的系统代理）：**

```powershell
# 读取 Windows 注册表中当前生效的代理开关、服务器地址与 PAC 脚本地址
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer, AutoConfigURL
```

* **正常直连状态**应该是：`ProxyEnable : 0`，且 `AutoConfigURL` 为空。
* **正常开启 Clash 状态**应该是：`ProxyEnable : 1`，且 `ProxyServer` 与你客户端设置里的“混合端口（Mixed Port）”完全一致（例如 `127.0.0.1:7897`）。

**如果发现端口不对或软件已关但 `ProxyEnable` 仍为 `1`，执行以下命令一键重置恢复上网：**

```powershell
# 彻底关闭系统代理并清除残留的 PAC 脚本
Set-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name ProxyEnable -Value 0
Remove-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" -Name AutoConfigURL -ErrorAction SilentlyContinue
```
> 执行后如果浏览器还没立刻反应，打开 Windows `设置 -> 网络和 Internet -> 代理`，确认“使用设置脚本”和“使用代理服务器”都已显示为“关”即可。

**macOS（终端检查并清理网络服务代理）：**

macOS 的代理是按网卡（如 `Wi-Fi`、`USB 10/100/1000 LAN`）分别设置的。很多人插拔过拓展坞后，某个网卡上残留了错误代理。

```bash
# 查看当前所有网络服务名称
networksetup -listallnetworkservices

# 检查 Wi-Fi 的 HTTP / HTTPS / SOCKS 代理状态
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"

# 如果发现端口与当前客户端不符，或需要强制清空恢复上网：
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
networksetup -setautoproxystate "Wi-Fi" off
```

---

## 二、浏览器扩展冲突与内置安全 DNS 劫持

在排除了操作系统层面的代理设置后，如果你发现**微信、钉钉、QQ 甚至用 `curl` 命令都能正常联网，唯独 Chrome / Edge 浏览器打不开网页**，那么问题几乎 100% 锁定在浏览器内部。

### 1. 代理类扩展程序的“绝对优先级”

Chromium 内核浏览器（Chrome、Edge、Brave）的代理控制权顺序是：**浏览器扩展程序 > 浏览器启动参数 > 操作系统系统代理**。

很多用户以前装过 `Proxy SwitchyOmega`、`ZeroOmega`、或者某些网页端“一键免费 VPN”插件（如 SetupVPN、Hola 等），甚至忘了自己装过。这些插件哪怕平时没点它，只要处于“启用”状态，就会死死锁住浏览器的 `chrome.proxy` API：
* **典型症状**：Clash 系统代理明明开在 `7897`，但 SwitchyOmega 里还配置着老旧的 `127.0.0.1:10809` 或某个已失效的远程 SOCKS5 服务器，或者处于“直接连接”模式导致你无论怎么切 Clash 节点都无法翻墙。
* **排查方法**：在浏览器地址栏输入 `chrome://extensions/`（Edge 为 `edge://extensions/`），将所有名称包含 Proxy、VPN、Switchy、Omega、Unblock 的扩展**全部暂时关闭**，然后按 `Ctrl+Shift+N` 打开无痕窗口测试网页。

### 2. 检查浏览器的真实代理状态

Chrome 提供了一个非常实用的内置诊断页面：在地址栏输入 **`chrome://net-internals/#proxy`**（或 **`edge://net-internals/#proxy`**），你会直接看到浏览器当前正在使用的 `Effective proxy settings`（实际生效代理）。
* 如果这里显示 `DIRECT`（直连），说明浏览器压根没走你的代理客户端；
* 如果这里显示的端口号不是你当前客户端的端口，说明有扩展或组策略篡改了它。

### 3. 浏览器“安全 DNS（DoH）”导致分流失效

现代 Chrome/Edge 默认在隐私设置中开启了“使用安全 DNS”（DNS-over-HTTPS）。一旦浏览器自己绕过系统直接去向远端 DoH 服务器查询域名，Clash 的 **Fake-IP 模式或基于域名的分流规则**就会被部分绕过，严重时甚至会导致海外网页一直卡在 `Resolving host...` 或证书异常。
* **建议做法**：在浏览器 `设置 -> 隐私和安全 -> 安全` 中，暂时关闭“使用安全 DNS”，将域名解析权完全交还给代理客户端统一调度。

---

## 三、客户端策略组误选与“假连通”陷阱

有时前半段（系统 -> 客户端）完全通畅，但为什么还是上不了网？这往往是客户端内部的**出站模式与策略组配置**出了逻辑错误。

### 1. Rule（规则）、Global（全局）与 Direct（直连）误选

* **误入 Global 模式且选了 DIRECT**：这是新手最常踩的坑！切换到 `Global（全局）` 模式后，系统内所有流量不再经过分流规则，而是全部涌向名为 `GLOBAL` 的总策略组。如果你忘记在 `GLOBAL` 组里手动选中一个海外节点（它默认往往停留在 `DIRECT` 或 `REJECT`），结果就是海外网站依然打不开，或者全网直接被 `REJECT` 拒之门外。
* **在 Global 模式下选了海外节点导致国内站极慢**：虽然能上外网，但访问国内银行、网盘、视频站全部绕道海外节点再回国，不仅消耗大量套餐流量，还经常触发国内风控或加载超时。日常使用请务必保持在 **`Rule（规则）`** 模式。

### 2. 节点“测速通、实际断”的落地机故障

客户端显示的 `50ms` 延迟，通常只是客户端向测试 URL 发起的轻量级 HTTP 204 请求的结果。在极少数情况下：
* 某些低端机场的落地服务器 IP 已被 Google、Cloudflare 或 OpenAI 拉黑，或者落地机本身的国际带宽已欠费/被拔线，但中转机还在响应心跳包；
* 或者机场的 `url-test` 自动测速分组选中了一个其实已经丢包严重的节点。

**验证方法**：不要依赖“自动选择”，手动在节点列表里切换 **2~3 个不同地区、不同协议的节点**（例如从香港 01 换到日本或新加坡节点），测试是否立即恢复上网。这也是为什么选择拥有多线冗余和健康监测机制的稳定服务商（如全线 IPLC 专线的[边缘节点](/brands/bianyuanjiedian/)、极连云等）能大幅减少此类“假连通”体验的原因。

---

## 四、命令行工具无效与底层路由表修复

很多开发者会遇到这样的情况：**浏览器已经能正常打开 Google 了，但在 PowerShell / Terminal 里执行 `git clone`、`pip install`、`npm install` 或 `curl https://google.com` 依然超时。**

### 1. 为什么终端工具不听系统代理的话？

因为系统代理（Windows Internet Settings / macOS Network Proxy）只是一个“建议性配置”，浏览器、微信等桌面 GUI 软件会主动去读取它，但大多数**命令行工具（Git、Curl、Docker、Python、Go）以及游戏客户端默认无视系统代理**，它们需要读取环境变量或依赖虚拟网卡（TUN 模式）。

**解决办法（二选一）：**
* **方案 A（最省心）：开启客户端的 TUN 模式（虚拟网卡模式）**。TUN 模式工作在操作系统网络层，能强制接管电脑上所有不走系统代理的终端、游戏和 UWP 应用流量。
* **方案 B（针对终端）：在当前终端会话中手动注入代理环境变量**（假设端口为 `7897`）：

```powershell
# Windows PowerShell 临时设置代理环境变量
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

```bash
# macOS / Linux Bash/Zsh 临时设置代理环境变量
export http_proxy=http://127.0.0.1:7897
export https_proxy=http://127.0.0.1:7897
export all_proxy=socks5://127.0.0.1:7897
```
*(注意：如果终端不需要代理了，别忘了取消这些环境变量，否则关闭客户端后终端也会断网。)*

### 2. 虚拟网卡残留导致的路由表黑洞

如果你之前开启过 TUN 模式，或者使用过其他 VPN/加速器，软件异常崩溃后可能会在系统里留下一条优先级极高的错误默认路由（例如把 `0.0.0.0/0` 指向一个已经失效的虚拟网关 `198.18.0.1`），导致即使关闭了系统代理依然全网断流。

**Windows 网络栈一键修复命令（管理员 PowerShell）：**

```powershell
# 1. 查看当前默认路由是否指向异常虚拟网关
Get-NetRoute -DestinationPrefix "0.0.0.0/0"

# 2. 若确认路由混乱且关闭所有代理后依然无法上网，重置 Winsock 目录与 TCP/IP 栈
netsh winsock reset
netsh int ip reset
ipconfig /flushdns
```
执行完毕后**重启电脑**，操作系统的网络栈与路由表就会恢复到出厂纯净状态。

---

## 五、特殊场景补充：UWP 应用、WSL2 与局域网共享的断网问题

在日常桌面使用中，还有三类经常被误认为“连上了却上不了网”的局部断网场景，它们都与 Windows/macOS 的隔离机制或虚拟网络架构有关。

### 1. Windows 微软商店（Microsoft Store）、Xbox 与 UWP 应用无网络

很多用户在开启 Clash 系统代理后，发现 Chrome 和微信都能秒开外网，但一打开 Microsoft Store、Xbox 应用或微软自带的 Mail/Copilot 客户端，就提示“请检查你的网络连接”。这是因为微软为了沙盒安全，**默认禁止 UWP（Universal Windows Platform）应用访问本地回环地址 `127.0.0.1`**，导致它们无法把流量送进 Clash 的本地监听端口！

**解决办法（二选一）：**
* **方法 A（推荐）**：直接开启客户端的 **TUN 模式**。TUN 工作在底层网卡层，完全绕过回环限制，所有 UWP 应用均可无感联网。
* **方法 B（工具解除回环限制）**：在 Clash Verge Rev / Mihomo Party 设置中点击 **`UWP 工具（Enable Loopback）`**，勾选需要放行的微软商店或 UWP 应用并保存即可；也可以在管理员 PowerShell 中针对特定包名执行 `CheckNetIsolation LoopbackExempt -a -n="<PackageFamilyName>"`。

### 2. WSL2（Windows Subsystem for Linux）内部无法通过代理联网

Windows 11/10 开启 WSL2 后，Ubuntu 子系统运行在独立的 Hyper-V 轻量级虚拟机中，它在子系统内部看到的 `127.0.0.1` 是子系统自己，而不是宿主 Windows 的 Clash！因此你在 WSL2 里执行 `export http_proxy=http://127.0.0.1:7897` 必然报错 `Connection refused`。

**正确打通方式：**
* 在客户端开启 **`允许局域网连接（Allow LAN）`**，然后在 Windows 11 22H2+ 中开启 WSL 的 `networkingMode=mirrored`（镜像网络模式），此时 WSL2 可以直接共享宿主机的 `127.0.0.1` 与 TUN 虚拟网卡。
* 若使用旧版 NAT 模式 WSL2，则需在 WSL 内部将代理地址指向宿主机的虚拟网关 IP（可通过 `ip route show | grep -i default | awk '{ print $3}'` 获取），并在 Windows 防火墙中放行 Clash 对 WSL 虚拟网卡网段的入站连接。

---

## 六、5 分钟闭环排查清单

下次遇到“显示连上了却上不了网”时，不要盲目重装客户端，按以下顺序逐一确认：

1. [ ] **看模式**：确认客户端处于 `Rule（规则）` 模式，且目标策略组选中的是具体有效节点（而非 `DIRECT` 或 `REJECT`）。
2. [ ] **换节点**：手动切换不同地区的节点，排除单一落地机故障或目标站风控拦截。
3. [ ] **对端口**：检查系统代理开关是否开启，且系统设置的代理端口与客户端 `Mixed Port` 完全一致。
4. [ ] **关插件**：在浏览器中关闭所有代理类扩展程序，并在隐私设置中关闭浏览器自带的安全 DNS，用无痕模式测试。
5. [ ] **看终端**：若仅终端/游戏连不上，开启 TUN 模式或注入 `HTTP_PROXY` 环境变量；若关闭一切代理后依然全网瘫痪，重置 `ProxyEnable = 0` 并运行 `netsh winsock reset` 重启。
