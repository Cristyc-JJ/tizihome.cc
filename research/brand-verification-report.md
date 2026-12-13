# 12 家收录品牌核验报告

- 核验日期：2026-12-13
- 核验脚本：`research/_verify_brands.py`
- 核验输出：`research/_brands_raw.json`
- 交叉参考线索：`fanqiangjichang.cc/brands/`、`jichangssr.vip/airports/`

## 1. 官方注册入口连通性核验结果（实测）

| 序号 | 品牌名称 | Slug | 推广位属性 | 确认注册链接 | HTTP 状态 | 页面标题 | 备注 |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| 01 | 边缘节点 | `bianyuanjiedian` | **全站唯一重点主推** | `https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9` | 200 | `edgenova 线路检测` | SPA 注册面板 |
| 02 | 极连云 | `jilianyun` | 普通收录 | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | 200 | `线路检测` | SPA 注册面板 |
| 03 | 光年梯 | `guangnianti` | 普通收录 | `https://gnt001.gntvipaff.cc/#/?code=5bgItxnH` | 200 | `线路检测` | 已按用户确认使用单等号 `code=5bgItxnH` |
| 04 | 速界 | `sujie` | 普通收录 | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | 200 | `速界 线路检测` | SPA 注册面板 |
| 05 | 快狸 | `kuaili` | 普通收录 | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | 200 | `快狸 线路检测` | SPA 注册面板 |
| 06 | 可信云 | `kexinyun` | 普通收录 | `https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx` | 200 | `可信云 线路检测` | SPA 注册面板 |
| 07 | 云界线 | `yunjiexian` | 普通收录 | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | 200 | `线路检测` | 已按用户确认使用规范 HTTPS 地址 |
| 08 | 大佬云 | `dalaoyun` | 普通收录 | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | 200 | `大佬云线路检测` | SPA 注册面板 |
| 09 | 环球梯 | `huanqiuti` | 普通收录 | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | 200 | `环球梯线路线路检测` | SPA 注册面板 |
| 10 | 闪电鼠 | `shandianshu` | 普通收录 | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | 200 | `闪电鼠线路检测` | SPA 注册面板 |
| 11 | 榴莲云 | `liulianyun` | 普通收录 | `http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | 200 | `榴莲云线路检测` | 实测 HTTPS 同路径亦返回 200，但链接保留用户原始 HTTP 参数，并在页面提示使用独立密码 |
| 12 | 神行加速 | `shenxingjiasu` | 普通收录 | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | 200 | `线路检测` | SPA 注册面板 |

## 2. 第三方资料交叉核对与冲突处理

由于 12 家官方注册入口均为登录后方可查看商店套餐的 SPA 面板，公开未登录态仅展示“线路检测”壳页面，因此当前套餐价格、线路类型与协议资料均来源于 `fanqiangjichang.cc` 与 `jichangssr.vip` 的第三方公开记录，并在全站统一标注“第三方参考资料 · 实际以官网结算页为准”。

### 发现的第三方资料冲突点（严禁直接采信冲突项）
1. **边缘节点 (`bianyuanjiedian`) 年付/一次性套餐冲突**：
   - `fanqiangjichang.cc` 记录：限时年付 `¥89/年`、不限时流量 `¥168/200GB`。
   - `jichangssr.vip` 记录：限时年付 `¥98/年`、一次性套餐 `¥100/100GB`。
   - **处理原则**：两家一致的月付标准套餐 `¥22/月（120GB/月）`、`1x` 倍率、`全线 IPLC 专线`、`V2Ray / Trojan / Shadowsocks`、`不限设备数` 予以采信展示；存在冲突的年付与一次性套餐标价**不在公开页面作为确定价格展示**，仅提示“官网另设限时年付与不限时流量包，具体档位与售价以官网结算页实时公示为准”，并将冲突记录写入 `missing-brand-data.md`。
2. **#07 云界线 至 #12 神行加速的月度流量配额**：
   - 两个参考站均标注“以官网实时档位为准”，未给出具体 GB 数。
   - **处理原则**：公开页面不编造流量数字，明确显示“以官网实时档位为准”。
3. **节点数量与实测延迟/SLA**：
   - 参考站标注了 `200+`、`150+` 等节点数估算，但官网未登录态无法核验真实在线节点数，也无实测延迟与 SLA。
   - **处理原则**：公开页面不展示未经核验的节点数量、虚构速度、虚构测速排名或虚构 SLA。

## 3. Logo 核验结论
- 对 12 家注册入口 HTML `<head>` 进行解析后，仅检测到常规 `/favicon.ico`（且部分站点无 icon 标签），未发现官方公开的矢量 SVG 或高分辨率透明 PNG 品牌 Logo。
- 按项目规范，不盗用其他站点素材、不使用 AI 伪造假 Logo，全站统一使用**原创文字型品牌标识组件 (`BrandBadge.astro`)**，并在 `missing-brand-data.md` 中完整列出缺少官方 Logo 的 12 家品牌。
