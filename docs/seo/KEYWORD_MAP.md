# KEYWORD_MAP.md — 全站大词入口与专题集群映射表（V3.0）

> 注：未接入第三方搜索量 API，所有搜索量/KD/CPC 均标记 `unknown`，不编造数据。

| 层级 | 核心大词 / 长尾簇 | 搜索意图 | 目标 URL | 页面类型 | 索引状态 |
| --- | --- | --- | --- | --- | --- |
| 首页大词入口 | 2026机场精选、机场推荐、机场线路与套餐对比 | 综合商业/导航 | `/` | 首页 | index |
| 一级流量入口 | 2026机场推荐、稳定靠谱机场推荐 | 商业调查 | `/recommend/` | 一级推荐枢纽 | index |
| 一级流量入口 | 机场品牌库、机场官网与优惠码查询 | 导航/资料 | `/brands/` | 品牌数据库 | index |
| 一级流量入口 | 机场套餐价格对比、月付/不限时单GB成本 | 交易/比价 | `/pricing/` | 固定价格台账 | index |
| 一级流量入口 | 机场独立深度评测、20维机场测评 | 商业调查 | `/reviews/` | 评测总览 | index |
| 一级流量入口 | 科学上网客户端大全、代理软件下载教程 | 操作型 | `/clients/` | 12款客户端中心 | index |
| 一级流量入口 | 机场网络技术、IEPL/VLESS/DNS架构 | 信息型 | `/tech/` | 网络技术专题 | index |
| 一级流量入口 | 科学上网知识库、机场排障百科 | 信息型 | `/wiki/` | 30篇知识库总览 | index |
| 二级大词专题 | 专线机场推荐、IEPL机场、IPLC专线 | 商业/技术 | `/topics/iepl-iplc-airport/` | 二级专题集群 | index |
| 二级大词专题 | 不限时机场、按量计费流量包、备用机场 | 交易/商业 | `/topics/onetime-unlimited-airport/` | 二级专题集群 | index |
| 二级大词专题 | ChatGPT节点、Claude机场、Netflix流媒体解锁 | 场景/操作 | `/topics/ai-streaming-airport/` | 二级专题集群 | index |
| 二级大词专题 | 便宜机场、20元以内高性价比月付机场 | 交易/比价 | `/topics/cheap-monthly-airport/` | 二级专题集群 | index |
| 品牌万字评测 | 快狸/极连云/光年梯/大佬云/光速云/暮光加速评测 | 品牌商业 | `/reviews/kuaili/` 等 6 篇 | 万字深度评测 | index |
| 全量品牌档案 | 30 家品牌档案与 24 家标准评测 | 品牌资料 | `/brands/[slug]/` · `/reviews/[slug]/` | 档案+评测 | index |
| 客户端与知识库 | 12 款客户端手册 + 30 篇 5,000 字级专题 | 操作/信息/排障 | `/clients/[slug]/` · `/wiki/[slug]/` | 手册+长文 | index |
| 索引辅助 | HTML 网站地图 | 抓取/发现 | `/sitemap/` | HTML 地图 | index |
| 禁止索引 | 站内搜索、历史归档表、404 | 功能页 | `/search/` · `/ranking/` · `/404` | 非索引页 | noindex |
