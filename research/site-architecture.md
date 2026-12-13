# 好梯子 (`nicetizi.mom`) 网站信息架构文档

## 1. 技术架构选型
- **框架**：Astro 5.x 静态站点生成（SSG），零冗余客户端 JS，首屏极速加载。
- **样式系统**：原生 CSS 变量 + 响应式网格（Mobile-First），浅色背景（`#F8FAFC`）、深蓝主视觉（`#0F2942`）、青蓝辅助色（`#0284C7` / `#06B6D4`）。
- **全站检索**：Pagefind 静态索引（构建后生成 `/pagefind/`），支持快捷键 `Ctrl/⌘ K`。
- **SEO & 索引**：`@astrojs/sitemap`、`@astrojs/rss`、统一 `SEO.astro` 组件（Canonical、OG、Twitter Card、JSON-LD）。本地开发阶段默认输出 `noindex, nofollow`（通过 `src/data/site.ts` 配置开关，未获授权不开启生产索引）。

## 2. 导航设计（桌面端分层 + 移动端抽屉）
桌面端顶部单行主导航包含 6 个核心入口 + 2 个分组下拉菜单，避免 10 个顶级链接在窄屏挤压：
- `首页` (`/`)
- `梯子推荐` (`/tizi-recommend/`)
- `梯子排行榜` (`/ranking/`，下拉：综合总榜、稳定榜、高性价比、便宜榜、月付榜、专线榜、电脑榜、AI 场景、流媒体场景)
- `品牌档案` (`/brands/`)
- `套餐价格` (`/plans/`)
- `教程与知识`（下拉分组：客户端中心 `/clients/`、线路知识 `/lines/`、使用场景 `/scenarios/`、故障排查 `/troubleshooting/`、知识库 `/knowledge/`、FAQ `/faq/`）
- 移动端（`< 1024px`）自动切换为汉堡抽屉菜单（Drawer），首屏仅保留品牌标识、搜索按钮与菜单按钮。

## 3. 完整路由表

| 路由 | 页面类型 | 核心职责 |
| :--- | :--- | :--- |
| `/` | 首页 | 11 段完整信息流：首屏、边缘节点主推、12 品牌速览、排行榜、价格对比、客户端、线路、场景、最新文章、FAQ、页脚 |
| `/tizi-recommend/` | 专题枢纽 | 「梯子推荐」完整选型指南与 12 家品牌决策入口 |
| `/ranking/` | 榜单总览 | 梯子排行榜总览 + 8 大分类榜导航 |
| `/ranking/[category]/` | 分类榜 | 8 个独立搜索意图榜单：`stable`、`value`、`cheap`、`monthly`、`dedicated`、`desktop`、`ai`、`streaming` |
| `/brands/` | 品牌库 | 12 家品牌档案目录（支持关键词、线路、协议前端筛选） |
| `/brands/[slug]/` | 品牌详情 | 12 家独立深度档案页（统一文字型标识、参数清单、静态套餐表、优劣与风险提示） |
| `/plans/` | 价格账本 | 12 家全量套餐价格静态对比（严格按：月付 → 年付 → 一次性） |
| `/clients/` | 客户端中心 | Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、sing-box、Surge、Quantumult X 等 9 款工具汇总 |
| `/lines/` | 线路知识 | IPLC、IEPL、BGP 中转、CN2 GIA 线路架构对比与教程入口 |
| `/scenarios/` | 使用场景 | ChatGPT、Claude、Gemini、Netflix、YouTube 4K、TikTok 场景适配指南 |
| `/troubleshooting/` | 故障排查 | 8 大高频故障自救索引与快速排查清单 |
| `/knowledge/` | 知识库首页 | 6 大知识分类导航 + 30+ 篇长文索引 |
| `/knowledge/[category]/` | 分类归档 | 6 个知识分类列表页 |
| `/knowledge/[category]/[slug]/` | 知识长文 | ≥3000 汉字深度长文（含直接答案、目录 TOC、FAQ、延伸阅读） |
| `/faq/` | 常见问题 | 全站高频 FAQ 聚合页（含 `FAQPage` 结构化数据） |
| `/disclosure/` | 透明披露 | 商业推广披露、编辑原则与风险提示页 |
| `/404` | 错误页 | 友好引导回首页、搜索与核心栏目 |
