# DESIGN_REGISTRY_ENTRY.md — jichangjingxuan.top

- **site_id:** `jichangjingxuan-top`
- **domain:** `https://jichangjingxuan.top/`（`status: confirmed`，由工作区路径识别）
- **brand_name:** `机场精选`（JichangJingxuan）
- **design_version:** `V1.0.0`
- **sync_status:** `LOCAL_SAVED_GLOBAL_SYNC_PENDING`（沙盒权限限制写入用户全局目录，已完整保存在本地 `portfolio-design-registry/`）

## 设计指纹摘要（Extracted from Code）
- **视觉概念：** 独立杂志编辑部（60%）× 瑞士国际主义网格（25%）× Stripe 数据比较（15%）
- **色彩系统（`src/styles/tokens.css` · `observed`）：**
  - 主背景：`#F7F4EE`（暖宣纸白，约 65%）
  - 内容表面：`#FFFFFF` / `#EFECE4`（约 20%）
  - 正文与结构线：`#161615` / `#4A4945` / `#D8D2C5`（约 10%）
  - 品牌强调色：`#C83E2B`（朱砂印泥红，约 3.5%）
  - 功能辅助色：`#1D4ED8`（钴蓝，约 1.5%）
- **字体系统（`src/styles/tokens.css` · `observed`）：**
  - 标题：`Noto Serif SC` / `Source Han Serif SC` / `Songti SC`
  - 正文：`PingFang SC` / `Noto Sans SC` / `Microsoft YaHei`
  - 数字与编号：`JetBrains Mono`（`tabular-nums`）
- **首页构图（`src/pages/index.astro` · `observed`）：**
  - 双层报刊 Masthead（顶部刊期披露条 + 6 栏主导航 + 检索入口）
  - Editorial Cover Split（左 7 栏超大衬线封面 + 右 5 栏《本期 Top 6 精选索引》）
  - 4 栏场景决策矩阵 → 全量 30 家可筛选速查表 → 客户端手册与知识库双栏目录
- **站内多模板（`observed`）：**
  - 榜单 `/ranking/`（编号列表 + 价格侧盒）
  - 品牌档案 `/brands/[slug]/`（报刊档案头 + 套餐表 + 优惠码复制）
  - 价格工具 `/pricing/`（预算/流量/单 GB 实时计算器）
  - 客户端手册 `/clients/[slug]/`（STEP 编号操作流）
  - 知识库 `/wiki/[slug]/`（吸顶目录 + 无边框单栏长文）
- **历史对比与相似度审查：**
  - 父目录 5 个同级站点目录均为空目录（`历史站点读取数量: 0`），跨站比较资料不足，已确立本站为系列首个基准设计。
