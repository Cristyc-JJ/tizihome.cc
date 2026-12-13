---
title: "TUN 模式故障排查：虚拟网卡安装、管理员权限与防火墙放行"
seoTitle: "TUN 模式故障排查：虚拟网卡安装、管理员权限与防火墙放行｜梯子之家"
description: "Clash/Sing-box 开启 TUN 模式后打不开开关、提示权限不足、全网断流或与游戏加速器冲突？详解 Wintun 驱动安装、Service Mode 服务提权、防火墙入站拦截与 macOS/Linux 路由排错。"
category: "troubleshooting"
directAnswer: "TUN 模式通过创建系统级虚拟网卡在网络层（L3）接管全设备流量，对权限和驱动要求远高于普通系统代理。遇到 TUN 无法开启或开启后断网，核心排查四点：1. 权限与服务模式（Windows 需安装 Service Mode 或以管理员运行，macOS 需输入系统密码授权 utun，Linux 需赋予核心 CAP_NET_ADMIN 权限）；2. 虚拟网卡驱动损坏或被安全软件拦截（检查设备管理器中的 Wintun 适配器及第三方防火墙）；3. 与其他 VPN、游戏加速器或 Docker/WSL2 虚拟网卡发生默认路由抢占冲突；4. 关闭 strict-route 或调整 stack（system/gvisor/mixed）解决兼容报错。"
updatedAt: "2026-12-13"
tags:
  - TUN模式
  - 虚拟网卡
  - Wintun
  - ServiceMode
  - 权限排查
faqs:
  - q: "点击开启 TUN 模式后开关自己弹回去了，或者提示权限不足怎么办？"
    a: "创建虚拟网卡并修改操作系统路由表属于高危内核级操作，普通用户权限的进程无法完成。在 Windows 上，你必须在客户端设置中点击安装“服务模式（Service Mode）”或者右键“以管理员身份运行”客户端；在 macOS 上需确保已授意系统辅助服务提权；Linux 则需使用 setcap 给内核二进制赋予网络管理权限。"
  - q: "开启 TUN 模式后，浏览器正常但电脑连不上局域网打印机或 NAS 了怎么修？"
    a: "这是因为虚拟网卡的路由优先级高于物理网卡，把发往 192.168.x.x 等局域网段的流量也错误地吞进了代理隧道，或者被防火墙隔离。解决办法是在客户端规则首部确保包含 GEOIP,LAN,DIRECT 或 IP-CIDR,192.168.0.0/16,DIRECT，并在 TUN 配置中将 auto-route 配合 route-exclude-address 排除内网网段。"
  - q: "TUN 模式下的网络栈（Stack）选 System、gVisor 还是 Mixed？"
    a: "Mixed（混合栈）是目前 Mihomo 内核最推荐的默认选项：它用 System 栈处理高速 TCP 流量，用 gVisor 处理 UDP 流量，兼顾了极高的吞吐性能与良好的防火墙兼容性。如果你在 Windows 上发现开启 System 栈导致蓝屏或被杀毒软件拦截，可切换为纯 gVisor 栈；若追求极限千兆跑满且系统防火墙干净，可测试 System 栈。"
relatedLinks:
  - label: "Clash 无法启动与服务修复"
    href: "/troubleshooting/"
  - label: "DNS 污染与 Fake-IP 冲突"
    href: "/troubleshooting/"
  - label: "全平台主流客户端介绍"
    href: "/clients/"
  - label: "边缘节点 IPLC 低延迟专线"
    href: "/brands/bianyuanjiedian/"
---

对于需要运行终端命令行（Git、Docker、Python、Curl）、玩外服游戏（Steam、Epic、Xbox 应用）或者使用 UWP/Electron 桌面应用的用户来说，普通的“系统代理（System Proxy）”往往力不从心——因为这些程序根本不听系统代理的话。此时，**TUN 模式（虚拟网卡模式）** 就成了刚需。

TUN 模式在操作系统内核的网络层（Layer 3）注册一块虚拟网卡（Windows 下通常为 `Wintun`，macOS/Linux 下为 `utun`），并修改系统默认路由表，把整台电脑的所有 TCP/UDP 流量强行“抓”进代理内核。正因为它直接触及操作系统底层网络栈，**一旦权限、驱动、防火墙或路由表有一处不匹配，就会出现开关弹回、全网断流、甚至游戏掉线等疑难杂症**。

---

## TUN 模式常见故障速查矩阵

| 故障现象 | 最可能原因 | 优先排查步骤 |
| :--- | :--- | :--- |
| 点击 TUN 开关后立即自动弹回关闭状态 | 缺少管理员权限 / Service Mode 未安装或损坏 | 第一节（服务模式与权限校验） |
| 开启 TUN 后提示 `create tun interface failed` | Wintun 驱动未加载、杀毒软件拦截、Linux 缺 `CAP_NET_ADMIN` | 第二节（虚拟网卡与防火墙） |
| TUN 开启成功，但整个电脑所有网页和应用全部断网 | DNS 未被 TUN 劫持（`dns.enable` 未开启）、或与企业 VPN/加速器路由打架 | 第三节（DNS 联动与路由冲突） |
| 仅部分软件或局域网 NAS/打印机在 TUN 下失联 | 缺失内网网段直连规则，或 `auto-detect-interface` 选错了物理网卡 | 第四节（Stack 选型与路由排除） |

---

## 一、权限与系统服务模式（Service Mode）修复

普通权限的应用程序在现代操作系统中**绝对没有资格创建虚拟网卡和修改全局路由表**。这是 TUN 开关点不开、弹回或报错 `operation not permitted` 的第一大原因。

### 1. Windows：Service Mode 与管理员权限

在 Clash Verge Rev、Mihomo Party 等客户端中，有两种方式赋予核心 TUN 权限：
* **方式 A（推荐）：安装服务模式（Service Mode）**。安装后，客户端会注册一个以 `LocalSystem` 最高权限运行的后台系统服务。这样你平时双击图标以普通权限打开 GUI，也能随时无感开关 TUN 模式，无需每次弹出 UAC 确认框。
  * **常见报错修复**：如果界面提示服务未安装或 `Service not running`，请先**右键客户端图标 -> 以管理员身份运行**，进入“设置 -> 服务模式”点击“卸载（Uninstall）”再重新点击“安装（Install）”，最后重启软件。
* **方式 B（临时测试）**：直接右键客户端，选择“以管理员身份运行”，看 TUN 开关是否能正常开启。如果管理员运行就能开，普通运行就弹回，100% 证实是 Service Mode 服务未正常工作。

### 2. macOS：系统密码授权与进程清理

在 macOS 上，客户端首次开启 TUN 模式时会弹窗要求输入开机密码，以便通过 `osascript` 或 `PrivilegedHelperTools` 为内核提权并创建 `utun` 设备。
* 如果之前点过“取消”或升级版本后权限失效，可以前往 `/Library/PrivilegedHelperTools/` 检查是否存在旧版残留的 helper 文件，在客户端设置中重新安装/重置核心服务即可。
* 如果在终端查看 `ifconfig | grep utun`，发现有多个残存的 `utun` 接口导致端口或路由占用，建议彻底退出客户端（`Cmd+Q`）并检查活动监视器里是否有残留的 `mihomo` 进程。

### 3. Linux：赋予内核 `CAP_NET_ADMIN` 能力

在 Ubuntu、Debian、Arch 等 Linux 桌面发行版上，切忌直接用 `sudo` 运行整个 GUI 客户端（容易导致桌面环境 Wayland/X11 与目录所有权错乱）。正确的做法是只给底层的核心二进制文件授予网络管理权限：

```bash
# 替换为你的客户端实际内核路径（例如 Clash Verge 或 Mihomo）
sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/bin/verge-mihomo

# 验证权限是否生效（应输出包含 cap_net_admin）
getcap /usr/bin/verge-mihomo
```
同时检查 `/dev/net/tun` 设备节点是否存在且当前用户有读写权限：
```bash
ls -l /dev/net/tun
# 若提示不存在（常见于部分精简容器/VPS），需加载内核模块：sudo modprobe tun
```

---

## 二、虚拟网卡驱动（Wintun）与防火墙拦截排查

Windows 下的现代代理内核（Mihomo / sing-box）主要依赖 WireGuard 团队开发的 **`wintun.dll`** 驱动来创建高性能虚拟网卡。

### 1. 检查 Wintun 虚拟网卡是否真正创建成功

开启 TUN 模式后，在管理员 PowerShell 中运行以下命令：

```powershell
# 查看当前所有网络适配器，寻找名称包含 Mihomo、Clash、sing-box 或 Wintun 的网卡
Get-NetAdapter | Format-Table Name, InterfaceDescription, Status, LinkSpeed
```

* **正常情况**：你应该能看到一条 `Status : Up` 的虚拟网卡记录（例如 `Meta`、`Mihomo` 或 `Clash`）。
* **异常情况 1（完全没有虚拟网卡）**：说明 `wintun.dll` 缺失、版本不匹配，或被安全软件拦截加载。请检查客户端安装目录或数据目录下是否存在 `wintun.dll`；若缺失，可重新覆盖安装官方完整包。
* **异常情况 2（网卡存在但状态为 `Disabled`）**：在“控制面板 -> 网络和共享中心 -> 更改适配器设置”中检查该虚拟网卡是否被手动禁用，右键启用即可。

### 2. 杀毒软件与 Windows 防火墙的“静默杀伤”

很多用户开启 TUN 后，客户端没报错，虚拟网卡也出现了，但**所有流量全部卡死**。这在安装了**火绒、360 安全卫士、卡巴斯基、McAfee** 或开启了严格入站规则的 Windows 系统中尤为常见：
* **原理**：虚拟网卡在系统看来是一块新接入的“未知公用网络”网卡。如果防火墙认为来自虚拟网卡的数据包是不受信任的入站流量，就会直接丢弃回包；或者杀毒软件的“流量监控/ARP 防护”阻止了内核对路由表的写入。
* **修复步骤**：
  1. 在 Windows 防火墙中放行 `mihomo.exe` / `verge-mihomo.exe` 的“专用”与“公用”全部网络权限。
  2. 如果使用的是第三方安全软件（如火绒/卡巴斯基），暂时关闭其“网络入侵防御”或“加密连接扫描（HTTPS 扫描）”测试；确认是其导致后，将虚拟网卡网段（如 `198.18.0.0/16`）与客户端程序加入排除列表。

---

## 三、DNS 联动失效与多隧道路由冲突

### 1. 致命前提：开启 TUN 必须同时开启内置 DNS！

这是无数用户在手写配置文件或导入精简订阅时踩过的坑：**在 Clash/Mihomo 中，TUN 模式强依赖 `dns.enable: true`**。
如果你开启了 TUN 模式，但配置文件里的 `dns` 板块被注释掉了或者 `enable: false`，虚拟网卡接管了全局流量后，却不知道如何解析域名（或者请求发往了被物理网卡隔离的本地 53 端口），直接结果就是**开启 TUN 瞬间全网断流**。

确保你的 TUN 与 DNS 核心联动配置如下：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip # TUN 模式下强烈推荐 fake-ip
  fake-ip-range: 198.18.0.1/16

tun:
  enable: true
  stack: mixed # 推荐 mixed 或 gvisor
  dns-hijack:
    - "any:53"
    - "tcp://any:53"
  auto-route: true
  auto-detect-interface: true
```
其中 `dns-hijack: ["any:53", "tcp://any:53"]` 是核心中的核心——它告诉虚拟网卡，无论电脑上的软件试图向哪个 IP（哪怕是写死了 `8.8.8.8:53` 的硬编码应用）发起 DNS 查询，都要强制劫持并交由 Mihomo 内核的 DNS 模块处理。

### 2. 与其他虚拟网卡 / VPN / 加速器的“路由抢占”

TUN 模式的工作原理是向系统注入一条极高优先级的默认路由（`0.0.0.0/0` 或 `0.0.0.0/1` + `128.0.0.0/1`）。如果你的电脑上同时运行着：
* 网易 UU 加速器、雷神加速器等游戏加速器；
* 公司办公用的 WireGuard、OpenVPN、AnyConnect、Tailscale、ZeroTier；
* WSL2 / Docker / VMware 虚拟化网络桥接。

它们也会同时修改路由表！结果就是数据包陷入死循环，或者流量被加速器抢走而代理失效。

**排查当前真实路由表（Windows PowerShell）：**
```powershell
Get-NetRoute -DestinationPrefix "0.0.0.0/0", "0.0.0.0/1", "128.0.0.0/1" |
  Sort-Object RouteMetric |
  Format-Table InterfaceAlias, DestinationPrefix, NextHop, RouteMetric
```
如果发现列表里混杂着未知的 VPN 网卡且 Metric 值更小，请彻底退出冲突的 VPN 或加速器软件，再重新开关一次代理客户端的 TUN 模式刷新路由。

---

## 四、网络栈（Stack）选型与内网/Docker 排除配置

### 1. `system` vs `gvisor` vs `mixed` 怎么选？

在客户端的 TUN 设置中，通常有一个 `Stack`（网络协议栈实现方式）选项：
* **`system`**：直接调用操作系统的原生 TCP/IP 协议栈，CPU 占用最低、千兆跑满性能最强，但在部分精简版 Windows 或安装了第三方安全软件的机器上容易出现兼容性报错或驱动冲突。
* **`gvisor`**：在用户态完全用 Go 语言重写了一套网络栈，与宿主系统隔离度极高，极少触发防火墙拦截或蓝屏，但极限吞吐量略低于 `system`。
* **`mixed`（强烈推荐）**：Mihomo 内核的杀手锏方案——**TCP 走 `system` 栈保证高带宽低延迟，UDP 走 `gvisor` 栈保证稳定性**。如果你开启 TUN 后发现网页能开但游戏掉线、或者频繁断开重连，切换为 `mixed` 或 `gvisor` 往往有奇效。

### 2. 解决开启 TUN 后无法访问局域网 NAS、Docker 或公司内网

当开启 `auto-route: true` 后，默认情况下虚拟网卡可能会把局域网或 Docker 容器网段也卷进来。如果你发现连不上 `192.168.x.x` 的路由器后台、群晖 NAS 或 WSL2，可以在 TUN 配置中加入 `route-exclude-address`（路由排除列表），让这些网段压根不进入虚拟网卡，直接由系统物理网卡处理：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: false # 若遇局域网或热点共享异常，务必保持 false
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
    - fc00::/7
```
同时需要注意 **`strict-route`（严格路由）**：如果设置为 `true`，内核会更激进地防止流量绕过虚拟网卡（防止任何泄漏），但副作用是容易导致本机无法作为热点分享给其他设备，或者导致 WSL2、局域网互访彻底中断。普通桌面用户建议保持 `strict-route: false`。

---

## 五、高阶排错：`auto-detect-interface` 选错网卡与局域网热点共享冲突

在笔记本双网卡（同时插着网线和连着 Wi-Fi）、或者电脑插着手机 USB 共享网络、安装过 VMware/VirtualBox 虚拟机的复杂环境下，即使权限和驱动都正常，开启 TUN 后依然可能全网瘫痪。

### 1. 为什么 `auto-detect-interface` 会导致路由死循环？

TUN 模式启用后，所有系统流量先进入虚拟网卡，代理内核再把加密后的流量从**真正的物理网卡**发出去。如果内核自动探测物理出口网卡（`auto-detect-interface: true`）时错误地绑定到了某块**没有外网连接权限的虚拟网卡**（例如 VMware Host-Only 网卡、Tailscale 虚拟网卡，甚至绑定回了自己刚创建的 TUN 网卡），数据包就会在内核里无限打转，CPU 飙升且全网断流。

**排查与手动指定出口网卡：**
在管理员 PowerShell 中查看当前真正连通外网的默认物理网卡名称：
```powershell
Get-NetRoute -DestinationPrefix "0.0.0.0/0" | Sort-Object RouteMetric | Select-Object -First 3 InterfaceAlias, NextHop
```
假设排名第一的物理网卡名称为 `WLAN` 或 `以太网`，你可以暂时关闭自动探测，在配置顶层显式绑定出口网卡名：
```yaml
interface-name: "WLAN" # 或 "以太网" / macOS 下的 "en0"
tun:
  enable: true
  auto-detect-interface: false
```
*(注意：如果笔记本经常在有线网和 Wi-Fi 之间切换，不建议长期写死 `interface-name`，而是卸载或禁用闲置的 VMware/VirtualBox 无用虚拟网卡，然后恢复 `auto-detect-interface: true`。)*

### 2. 开启 TUN 后，电脑开启“移动热点”或“局域网共享”无网络

很多用户在宿舍或出差时习惯用 Windows 笔记本开“移动热点”给 Switch、PS5 或手机共享梯子，却发现开启 Clash 的 TUN 模式并打开 `Allow LAN` 后，手机连上热点完全上不了网。

核心原因在于：**Windows 移动热点的子网段（通常是 `192.168.137.0/24`）流量进入宿主机后，被 `strict-route: true` 拦截，或者被 Windows 防火墙的公用网络策略阻断了转发。**
* **修复步骤**：
  1. 确保配置中 `strict-route: false` 且 `allow-lan: true`。
  2. 将热点网段 `192.168.137.0/24` 保留在正常规则流转中（或检查防火墙是否允许 `vEthernet` 热点网卡与 `Meta` TUN 网卡之间的转发）。
  3. 如果使用手机/游戏机连接电脑代理，更稳定的方案通常是在游戏机 Wi-Fi 设置里**手动填写电脑局域网 IP + 7897 HTTP 代理端口**，而无需强依赖 TUN 热点透明转发。

### 3. 进程规则（Process-Name）在 TUN 模式下的精准分流

开启 TUN 后，除了按域名和 IP 分流，还可以利用 `PROCESS-NAME` 规则强制让某些软件走直连或代理（例如避免游戏下载器偷跑昂贵的流量）：
```yaml
rules:
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  - PROCESS-NAME,baidunetdisk.exe,DIRECT
  - PROCESS-NAME,WeChat.exe,DIRECT
```
如果发现某条 `PROCESS-NAME` 规则在 TUN 下没有生效，检查任务管理器中该进程的真实 `.exe` 大小写名称，并确认没有在全局设置中禁用 `find-process-mode`。在 macOS 下，进程名通常区分大小写且不包含 `.exe` 后缀（例如 `curl`、`WeChat`）；而在 Linux 下则应填写二进制可执行文件名（如 `firefox`、`python3`）。合理利用进程分流不仅能避免大流量下载误耗机场配额，还能让国内网游客户端直接绕过虚拟网卡走物理直连，降低额外封装延迟。

---

## 六、TUN 故障快速恢复五步法

1. **提权运行**：Windows 下确保已安装并启动 `Service Mode`（或以管理员身份运行），macOS/Linux 确保完成权限授权与 `setcap`。
2. **确认驱动与安全软件**：检查设备管理器/网络适配器中 `Wintun` / `Meta` 网卡是否正常启动，并将客户端目录加入杀软白名单。
3. **检查 DNS 开关**：确认配置中 `dns.enable: true` 且 TUN 已配置 `dns-hijack: ["any:53"]`。
4. **切换协议栈**：将 TUN Stack 从 `system` 切换为 `mixed` 或 `gvisor`，关闭 `strict-route`。
5. **隔离冲突软件**：彻底退出其他 VPN、游戏加速器及冗余虚拟网卡软件后，重新开关 TUN 刷新系统路由表。
