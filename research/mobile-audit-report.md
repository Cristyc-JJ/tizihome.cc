# 移动端与多视口响应式审查报告

- 审查日期：2026-12-13
- 覆盖断点设计：`320px`、`360px`、`375px`、`390px`、`430px`、`768px`、`1024px`、`1280px`、`1440px`、`1920px`

## 1. Mobile-First 关键实现检查

1. **全局防横向溢出**：
   - `html` 与 `body` 统一配置 `overflow-x: clip` 与 `box-sizing: border-box`，所有图片与 SVG 限制 `max-width: 100%; height: auto`。
2. **手机端导航收敛**：
   - `< 1024px` 视口下隐藏桌面端多级横向导航，仅保留品牌标识、站内搜索按钮与「菜单」触发器；点击后展开全屏抽屉导航（`.mobile-drawer`），子栏目以双列网格（`.mobile-sub-list`）排布，避免 10 个栏目在首屏挤压换行。
3. **表格横向安全滚动**：
   - 首页套餐对比表、`/plans/` 全量账本表、`/brands/[slug]/` 套餐表与 `/lines/` 线路对比表均包裹在 `.table-scroll`（`overflow-x: auto; -webkit-overflow-scrolling: touch;`）中，确保 `320px–430px` 小屏手机不会发生整页横向溢出。
4. **网格自适应断点**：
   - `.grid-2`、`.grid-3`、`.grid-4` 默认单列（`1fr`），在 `640px` / `768px` / `1024px` 逐级扩展为 2 列、3 列、4 列。
5. **文章目录与侧栏**：
   - 知识库文章页（`.article-layout`）在移动端为单列流式排布，在 `>= 1024px` 桌面端切换为右侧 `260px` 吸顶目录（`.toc-sticky`）。
6. **轻量化动效**：
   - 首页 Hero 节点拓扑 SVG 动画支持 `@media (prefers-reduced-motion: reduce)` 自动降级关闭，且不阻塞主线程渲染。
