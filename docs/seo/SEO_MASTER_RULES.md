# SEO_MASTER_RULES.md — 机场精选全站 SEO 大词入口总规范（V3.0）

1. **架构模型：** 核心行业大词（首页 `/`）→ 一级入口（`/recommend/`、`/brands/`、`/pricing/`、`/reviews/`、`/clients/`、`/tech/`、`/wiki/`）→ 二级大词专题集群（`/topics/iepl-iplc-airport/`、`/topics/onetime-unlimited-airport/`、`/topics/ai-streaming-airport/`、`/topics/cheap-monthly-airport/`）→ 30 家品牌档案与 30 篇深度评测 → 12 款客户端手册与 30 篇 5,000 字级知识库文章 → HTML/XML 网站地图。
2. **一意图一主 URL：** 严禁多页面争夺同一搜索意图；`/ranking/` 与 `/search/` 设为 `noindex` 且排除出 `sitemap-index.xml`。
3. **事实与商业边界：** 不设全站唯一主推机场；前六名固定商业顺位，其余 24 家固定种子（`jichangjingxuan-2026-v1`）稳定随机；商业顺序、客观评测结论（暂未实测）、资料完整度三者严格分离；不虚构搜索量、KD 或测速数据。
4. **结构化数据一致：** 仅在页面实际存在对应内容时输出 `Organization`、`WebSite`、`BreadcrumbList`、`ItemList`、`Service`、`Article`、`SoftwareApplication`、`HowTo`、`FAQPage` JSON-LD。
5. **正文纯净度：** 页面可见正文与导航不展示本站域名字符串，保留底层 Canonical/Sitemap 技术配置。
