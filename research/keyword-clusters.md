# 好梯子关键词聚类方案 (Keyword Clusters)

本聚类方案严格遵循“单一搜索意图仅设置一个主要承接页面”的原则，避免站内关键词互相竞争（Cannibalization），且不虚构任何搜索量或难度数值。

## 聚类 1：核心决策与综合推荐（Hub）
- **主承接页**：`/`（首页）、`/tizi-recommend/`（梯子推荐指南）
- **核心词**：`梯子推荐`、`2026 梯子推荐`、`2027 梯子推荐`、`最新梯子推荐`、`好用的梯子`
- **内链策略**：首页承接最高维度核心词，引导至边缘节点主推入口、`/ranking/` 分类榜、`/brands/` 品牌库与 `/plans/` 套餐账本。

## 聚类 2：多维排行榜与设备/场景筛选（Ranking）
- **主承接页**：`/ranking/` 及 8 个独立分类视图
  - `/ranking/stable/`：`稳定梯子推荐`、`靠谱梯子推荐`、`稳定机场推荐`
  - `/ranking/value/`：`性价比梯子`
  - `/ranking/cheap/`：`便宜梯子推荐`、`便宜梯子`
  - `/ranking/monthly/`：`月付梯子`
  - `/ranking/dedicated/`：`专线梯子`、`高速梯子推荐`、`高端梯子`、`高速稳定梯子`
  - `/ranking/desktop/`：`电脑梯子推荐`
  - `/ranking/ai/`：`ChatGPT 梯子推荐`
  - `/ranking/streaming/`：`Netflix 梯子推荐`

## 聚类 3：12 家品牌独立档案与套餐账本（Database）
- **主承接页**：`/brands/`、`/brands/[slug]/`、`/plans/`
- **核心词**：12 家品牌名、`梯子套餐价格`、`大流量梯子`、`梯子价格对比`
- **数据原则**：全站统一读取 `src/data/brands.ts`，价格展示严格按 `月付 → 年付 → 一次性` 顺序，不把年付折算价写成月付价。

## 聚类 4：知识库六大专题集群（Knowledge Base，首批 30 篇）
1. **梯子推荐与选购**（`/knowledge/selection/`）：梯子推荐完整指南、新手选型、稳定性判断、便宜与高端区别、付费注意事项、电脑与手机对比。
2. **机场与套餐知识**（`/knowledge/airport/`）：机场定义、机场与 VPN 区别、月付与年付、流量倍率、不限时流量、每 GB 成本核算。
3. **线路与协议**（`/knowledge/network/`）：IPLC 与 IEPL 区别、BGP 中转、CN2 GIA、直连/中转/专线对比、延迟与丢包、晚高峰降速。
4. **客户端教程**（`/knowledge/clients/`）：Clash Verge Rev、Mihomo 内核、Shadowrocket 小火箭、v2rayN、sing-box、Surge 与 Quantumult X。
5. **AI 与流媒体**（`/knowledge/ai-streaming/`）：ChatGPT、Claude、Gemini、Netflix、YouTube 4K、TikTok。
6. **故障诊断**（`/knowledge/troubleshooting/`）：节点全部超时、订阅更新失败、Clash 无法启动、连上无网、DNS 异常、TUN 模式故障、速度慢、延迟丢包异常。
