# 机场精选（JICHANG JINGXUAN）

基于 Astro 5 + TypeScript + Content Collections 构建的中文机场评测、固定套餐价格台账、代理客户端手册与科学上网知识库平台。

## 本地开发与构建

```powershell
npm.cmd install
npm.cmd run dev
$env:ASTRO_TELEMETRY_DISABLED="1"; npm.cmd run build
npm.cmd run preview
```

## 自动化验收与 IndexNow 提交

- 全站 SEO / 断链 / Sitemap / JSON-LD 校验：`node scripts/verify-dist.mjs`
- 渲染正文汉字统计核查：`node scripts/count-words.mjs`
- 线上部署完成后提交 IndexNow（需先确保 `https://jichangjingxuan.top/e8c4f9a2b71d4e6093a5c1f8d2b4e701.txt` 可公网访问）：`node scripts/submit-indexnow.mjs`
