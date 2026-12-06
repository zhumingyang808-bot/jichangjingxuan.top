# SEO_CHANGELOG.md — SEO 升级变更日志

## 2026-12-06 (V3.0 全站 SEO 大词入口升级)
- **商业链接更新：** 将极连云（`jilianyun`）推广链接更新为 `https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr`。
- **Sitemap 索引净化：** 在 `astro.config.mjs` 中过滤 `/404`、`/search/`、`/ranking/`，确保 XML Sitemap 仅收录可索引规范页面。
- **核心大词二级专题扩建：** 新增 4 个独立搜索意图专题页（`/topics/iepl-iplc-airport/`、`/topics/onetime-unlimited-airport/`、`/topics/ai-streaming-airport/`、`/topics/cheap-monthly-airport/`）。
- **HTML 网站地图：** 新增 `/sitemap/` 并接入全站 Footer，消除潜在孤立页面。
- **首页与内链网络升级：** 首页新增行业大词 FAQ 与 `FAQPage` Schema；全站 30 篇知识库文章底部升级上下游专题与万字评测内链；12 款客户端页面升级 `SoftwareApplication` + `HowTo` 双 Schema。
- **文档归档：** 建立 `docs/seo/` 5 份规范台账与 `docs/reports/full_site_seo_upgrade_report.md`。
