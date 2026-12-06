export const SITE_CONFIG = {
  domain: 'https://jichangjingxuan.top',
  hostname: 'jichangjingxuan.top',
  brandName: '机场精选',
  englishName: 'JICHANG JINGXUAN',
  tagline: '看清线路、读懂套餐，找到适合自己的选择。',
  issueLabel: 'DIGITAL ATLAS · 2026.12 资料核查版',
  description:
    '机场精选是独立运营的中文机场评测、品牌数据库、固定套餐比价与网络技术知识平台。看清线路、读懂套餐，找到适合自己的选择。',
  email: 'editorial@jichangjingxuan.org',
  shuffleSeed: 'jichangjingxuan-2026-v1',
  nav: [
    { label: '首页', href: '/' },
    { label: '机场推荐', href: '/recommend/' },
    { label: '品牌档案', href: '/brands/' },
    { label: '套餐价格', href: '/pricing/' },
    { label: '深度评测', href: '/reviews/' },
    { label: '客户端', href: '/clients/' },
    { label: '网络技术', href: '/tech/' },
    { label: '知识库', href: '/wiki/' }
  ],
  footerTopics: [
    { label: '机场推荐指南', href: '/recommend/' },
    { label: '30 家品牌档案库', href: '/brands/' },
    { label: '固定套餐价格表', href: '/pricing/' },
    { label: '独立深度评测汇总', href: '/reviews/' },
    { label: '客户端配置手册', href: '/clients/' },
    { label: '网络协议与线路技术', href: '/tech/' },
    { label: '科学上网知识库', href: '/wiki/' },
    { label: 'IEPL/IPLC 专线机场专题', href: '/topics/iepl-iplc-airport/' },
    { label: '不限时流量包与备用专题', href: '/topics/onetime-unlimited-airport/' },
    { label: 'AI 与流媒体解锁专题', href: '/topics/ai-streaming-airport/' },
    { label: '¥20 以内高性价比月付专题', href: '/topics/cheap-monthly-airport/' }
  ],
  footerTrust: [
    { label: '关于机场精选', href: '/about/' },
    { label: '评测与排序方法', href: '/methodology/' },
    { label: '商业推广关系披露', href: '/disclosure/' },
    { label: '联系与纠错', href: '/contact/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '免责声明', href: '/disclaimer/' },
    { label: '站内检索', href: '/search/' },
    { label: 'HTML 网站地图', href: '/sitemap/' },
    { label: 'XML 网站地图', href: '/sitemap-index.xml' },
    { label: 'RSS 订阅源', href: '/rss.xml' }
  ]
} as const;
