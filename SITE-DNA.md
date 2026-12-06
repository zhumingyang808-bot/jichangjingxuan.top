# SITE-DNA.md — 机场精选 (JICHANG JINGXUAN) V2.0 Digital Atlas

- **正式域名：** `https://jichangjingxuan.top`
- **中文/英文品牌：** 机场精选 / `JICHANG JINGXUAN`
- **品牌口号：** 看清线路、读懂套餐，找到适合自己的选择。
- **视觉定位：** **Orbital Telemetry Atlas · 精密数字航图实验室**（国际科技媒体 × 网络拓扑航图 × 数据实验室排版）
- **核心商业边界：** 不设置唯一主推机场；固定前六名商业展示顺序（快狸、极连云、光年梯、大佬云、光速云、暮光加速）；其余 24 家采用固定种子确定性随机排序；商业顺序、客观评测结论、品牌资料完整度三者完全分离。

## 独立配色与比例（`src/styles/tokens.css`）
- `--bg-atlas: #F3F5F8`（60% 航图冷雾画布）
- `--bg-surface: #FFFFFF` / `--bg-panel: #E9EEF4`（25% 数据与内容图版）
- `--ink-primary: #0D1B2A` / `--ink-secondary: #334155` / `--ink-muted: #64748B`（10% 经纬墨蓝文字与结构轴）
- `--atlas-teal: #0B6E75` / `--atlas-teal-soft: #E6F4F5`（3.5% 主识别航线青）
- `--atlas-signal: #D95D24` / `--atlas-signal-dark: #B54716`（1.5% 坐标信标橙 CTA）
- `--grid-line: #D5DCE4` / `--axis-strong: #0D1B2A`

## 原创品牌 Logo 与图形语言
- **原创 SVG Logo：** 经纬罗盘节点徽标（同心经纬环 + 交叉航线 + 中心节点），内联至导航、Footer 与 `public/favicon.svg`。
- **首屏数字航图 SVG：** 原创亚太—北美—欧洲网络拓扑矢量航图（含 HKG / TYO / SIN / LAX / FRA 坐标锚点、IEPL/BGP 概念路径弧线与轻量 CSS `stroke-dashoffset` 航迹动效，完整响应 `prefers-reduced-motion`）。
