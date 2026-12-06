# DESIGN-SYSTEM.md — jichangjingxuan.top 设计规范

## 1. Design Tokens（映射至 `src/styles/tokens.css`）
- `--bg-paper: #F7F4EE`
- `--bg-surface: #FFFFFF`
- `--bg-muted: #EFECE4`
- `--ink-primary: #161615`
- `--ink-secondary: #4A4945`
- `--ink-muted: #76736C`
- `--border-hairline: #D8D2C5`
- `--border-strong: #161615`
- `--accent-vermilion: #C83E2B`
- `--accent-vermilion-dark: #A63121`
- `--accent-vermilion-soft: #FDF2F0`
- `--accent-cobalt: #1D4ED8`
- `--status-ok: #15803D`
- `--status-warn: #B45309`
- `--radius-none: 0px`
- `--radius-xs: 2px`
- `--radius-sm: 4px`

## 2. 容器与组件形态规则（反千篇一律白圆角卡片）
- **榜单与索引：** 使用 **1px 实线网格行 / 大编号横条**，左侧朱砂红等宽序号 `01`–`31`，右侧价格与 CTA，无大圆角阴影。
- **品牌档案头：** 采用 **报刊档案卡（Dossier Header）**，含事实来源状态标签（官方资料整理 / 暂未实测）。
- **知识库与评测正文：** **无卡片边框沉浸式阅读流**，配合左侧或顶部吸顶 TOC 与 Callout 细线提示块。
- **按钮规范：** 主按钮为深墨炭底白字或朱砂红底白字（`border-radius: 2px`），次按钮为 `1px solid #161615` 线框按钮。

## 3. 动效与可访问性
- 仅使用轻量 `opacity` 与 `transform` 过渡（180ms–240ms），表格与编号列表具备清晰 `:hover` 与 `:focus-visible` 轮廓（`2px solid #C83E2B`）。
- 完整支持 `@media (prefers-reduced-motion: reduce)`，禁用所有非必要位移与过渡。
- 触屏目标最小 `44x44px`，表格在移动端支持横向滚动与提示。
