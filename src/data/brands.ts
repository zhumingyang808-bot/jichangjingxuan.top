export type FactStatus = '官方/提供资料整理' | '部分字段待核查' | '含待确认冲突';
export type CompletenessLevel = '较高' | '中等' | '基础';

export interface PlanSummary {
  name: string;
  priceCny: number;
  billingCycle: '月付' | '年付轻量' | '一次性不限时';
  trafficGb: number | null;
  multiplierNote?: string;
  deviceLimitNote?: string;
  note?: string;
}

export interface AirportBrand {
  displayOrder: number;
  orderType: '固定前六商业顺序' | '固定种子随机顺序';
  isTopSix: boolean;
  slug: string;
  name: string;
  aliases?: string[];
  englishName?: string;
  affUrl: string;
  foundedYear?: string;
  couponCode: string | null;
  couponNote?: string;
  starterPriceCny: number;
  starterTrafficGb: number | null;
  billingType: '月付' | '一次性不限时';
  plans: PlanSummary[];
  protocols: string[];
  routeArchitecture: string;
  regions: string;
  clientCompatibility: string;
  aiStreamingInfo: string;
  speedTestStatus: string;
  highlights: string[];
  tagline: string;
  tags: string[];
  factStatus: FactStatus;
  conflictNote?: string;
  sourceNote: string;
  checkedAt: string;
  completenessScore: number;
  completenessLevel: CompletenessLevel;
}

type RawBrand = Omit<AirportBrand, 'displayOrder' | 'orderType' | 'completenessScore' | 'completenessLevel'>;

const FIXED_TOP_SIX_RAW: RawBrand[] = [
  {
    isTopSix: true,
    slug: 'kuaili',
    name: '快狸',
    affUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=OYKzjZdm',
    foundedYear: '2023',
    couponCode: 'kl888',
    starterPriceCny: 12,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [
      { name: '入门月付套餐', priceCny: 12, billingCycle: '月付', trafficGb: 100, note: '实际月付入门档' },
      { name: '轻量年付套餐', priceCny: 8, billingCycle: '年付轻量', trafficGb: 30, note: '原始资料标明为轻量年付套餐折算 8元/30GB，非单月购入价' }
    ],
    protocols: ['VLESS'],
    routeArchitecture: '三网优化 + 智能负载均衡 + IEPL 专线（来源：提供资料）',
    regions: '节点覆盖 60+ 地区（来源：提供资料）',
    clientCompatibility: '提供自研客户端，通用订阅兼容 Clash Verge Rev / Shadowrocket / v2rayN（格式层面）',
    aiStreamingInfo: '提供资料标注流媒体全解锁、AI 全解锁（本站暂未独立复测）',
    speedTestStatus: '暂未进行本站独立晚高峰实测',
    highlights: [
      'VLESS 协议架构',
      '节点覆盖 60+ 地区',
      '三网优化与智能负载均衡',
      'IEPL 专线与性价比小包',
      '流媒体全解锁、AI 全解锁（提供资料）',
      '提供自研客户端'
    ],
    tagline: '面向极客、跨境电商、设计师及外贸企业的网络加速服务，主打性价比小包与专线均衡体验。',
    tags: ['固定前六', 'IEPL 专线', 'VLESS', 'AI/流媒体', '月付入门'],
    factStatus: '官方/提供资料整理',
    sourceNote: '依据项目提供的品牌资料整理；本站暂未进行独立测速。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: true,
    slug: 'jilianyun',
    name: '极连云',
    affUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr',
    couponCode: 'jly888',
    couponNote: '原始资料文末亦列出大写形式 JLY888，以官网结算页为准',
    starterPriceCny: 18,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [{ name: '入门月付套餐', priceCny: 18, billingCycle: '月付', trafficGb: 100 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查（原始资料未披露具体专线/中转比例）',
    regions: '待核查',
    clientCompatibility: '待核查（需登录后在面板确认订阅格式）',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['18 元/月 100GB 入门月付', '提供优惠码 jly888 / JLY888'],
    tagline: '位列固定商业展示第 02 位的均衡型月付机场，18 元档提供 100GB 基础流量。',
    tags: ['固定前六', '月付均衡', '有优惠码'],
    factStatus: '部分字段待核查',
    conflictNote: '优惠码在正文中为 jly888，文末清单为 JLY888（大小写并存）。',
    sourceNote: '依据项目提供的品牌资料整理；协议与线路细节待后续核查。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: true,
    slug: 'guangnianti',
    name: '光年梯',
    affUrl: 'https://1579.gntaff.com/#/?code=PzvG9uPl',
    couponCode: 'gnt80',
    couponNote: '原始资料文末亦列出大写形式 GNT80，以官网结算页为准',
    starterPriceCny: 18,
    starterTrafficGb: 110,
    billingType: '月付',
    plans: [{ name: '入门月付套餐', priceCny: 18, billingCycle: '月付', trafficGb: 110 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['18 元/月 110GB 较高性价比入门包', '提供优惠码 gnt80 / GNT80'],
    tagline: '位列固定商业展示第 03 位，同 18 元月付价位提供 110GB 流量配额。',
    tags: ['固定前六', '月付均衡', '有优惠码'],
    factStatus: '部分字段待核查',
    conflictNote: '优惠码在正文中为 gnt80，文末清单为 GNT80（大小写并存）。',
    sourceNote: '依据项目提供的品牌资料整理；具体协议与节点分布待核查。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: true,
    slug: 'dalaoyun',
    name: '大佬云',
    affUrl: 'https://liu01.dalaoyunaff.com/#/?code=2t5G89x2',
    couponCode: 'dly88',
    starterPriceCny: 19.9,
    starterTrafficGb: null,
    billingType: '月付',
    plans: [{ name: '入门套餐', priceCny: 19.9, billingCycle: '月付', trafficGb: null }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['19.9 元入门月付档位', '提供优惠码 dly88'],
    tagline: '位列固定商业展示第 04 位，主打 19.9 元入门订阅方案。',
    tags: ['固定前六', '有优惠码'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理；入门套餐流量额度暂未在原始资料中注明。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: true,
    slug: 'guangsuyun',
    name: '光速云',
    affUrl: 'https://mdlky.gsyaff.com/#/?code=vEef8x6o',
    couponCode: null,
    starterPriceCny: 17,
    starterTrafficGb: 110,
    billingType: '月付',
    plans: [
      { name: '月付入门套餐', priceCny: 17, billingCycle: '月付', trafficGb: 110 },
      { name: '斯诺克一次性永久套餐', priceCny: 147, billingCycle: '一次性不限时', trafficGb: 247 }
    ],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['17 元/月 110GB 月付入门', '提供 147 元 / 247GB 斯诺克一次性永久套餐'],
    tagline: '位列固定商业展示第 05 位，同时覆盖 17 元月付小包与 247GB 一次性不限时流量包。',
    tags: ['固定前六', '不限时套餐', '低单价'],
    factStatus: '官方/提供资料整理',
    sourceNote: '依据项目提供的品牌资料整理；本站暂未进行独立测速。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: true,
    slug: 'muguangjiasu',
    name: '暮光加速',
    affUrl: 'https://varnexa.twilightaff.com/#/?code=hQ6chyv1',
    couponCode: null,
    starterPriceCny: 20,
    starterTrafficGb: null,
    billingType: '月付',
    plans: [{ name: '基础套餐', priceCny: 20, billingCycle: '月付', trafficGb: null }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['¥20.00/月基础方案'],
    tagline: '位列固定商业展示第 06 位，提供 20 元档基础月付订阅。',
    tags: ['固定前六', '20元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理；基础套餐流量额度待后续核查。',
    checkedAt: '2026-12-06'
  }
];

const REMAINING_RAW: RawBrand[] = [
  {
    isTopSix: false,
    slug: 'xingdaomeng',
    name: '星岛梦',
    affUrl: 'https://kfccbb.xingdaomeng.com/#/?code=lzOA8uny',
    couponCode: 'nmw888',
    couponNote: '新人注册 9 折',
    starterPriceCny: 25,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: '超量 150G', priceCny: 25, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: '企业级内网专线（来源：提供资料）',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '提供资料标注解锁丰富（本站暂未独立复测）',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['六年老牌服务商', '企业级内网专线', '套餐种类多，支持不限时套餐', '解锁能力丰富'],
    tagline: '拥有六年运营背景的老牌专线机场，提供企业级内网专线与不限时流量选项。',
    tags: ['老牌机场', '内网专线', '不限时套餐', '有优惠码'],
    factStatus: '官方/提供资料整理',
    sourceNote: '依据项目提供的品牌资料整理；本站暂未进行独立测速。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'weituyun',
    name: '唯兔云',
    affUrl: 'https://fast.v2yunvipaff.com/#/?code=NGLIDY3a',
    foundedYear: '2020',
    couponCode: null,
    starterPriceCny: 24.9,
    starterTrafficGb: null,
    billingType: '月付',
    plans: [{ name: '普通版', priceCny: 24.9, billingCycle: '月付', trafficGb: null }],
    protocols: ['VLESS'],
    routeArchitecture: '三网优化 + 智能负载均衡（来源：提供资料）',
    regions: '节点覆盖 60+ 地区（来源：提供资料）',
    clientCompatibility: '兼容支持 VLESS 的主流客户端（格式层面）',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['2020 年起运营', 'VLESS 协议', '节点覆盖 60+', '三网优化与智能负载均衡'],
    tagline: '2020 年开业的老牌机场，采用 VLESS 协议并支持三网优化与智能负载均衡。',
    tags: ['老牌机场', 'VLESS', '三网优化'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理；普通版流量额度待核查。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'weifeng',
    name: '微风',
    affUrl: 'https://edp01.breezenetaff.com/#/?code=BqigAVZu',
    couponCode: null,
    starterPriceCny: 25,
    starterTrafficGb: 200,
    billingType: '月付',
    plans: [{ name: '乘风 (Riding)', priceCny: 25, billingCycle: '月付', trafficGb: 200 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['乘风套餐 ¥25.00/月 含 200GB 流量', '单 GB 成本约 ¥0.125'],
    tagline: '基础档即提供 200GB 月流量配额，适合中高流量消耗场景。',
    tags: ['200GB大流量', '25元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'feimao',
    name: '飞猫',
    affUrl: 'https://flycat1.flycatvipaff.cc//#/?code=8WRuZkm8',
    foundedYear: '2023',
    couponCode: 'flycat888',
    starterPriceCny: 25,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: '星耀版', priceCny: 25, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: 'IEPL 专线（来源：提供资料）',
    regions: '待核查',
    clientCompatibility: '支持订阅导入（原始资料注明：需联系在线客服）',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['2023 年开业', 'IEPL 专线性价比小包', '支持订阅导入（需联系在线客服）'],
    tagline: '主打 IEPL 专线性价比小包的机场服务，星耀版 25 元/月含 150GB 流量。',
    tags: ['IEPL 专线', '有优惠码'],
    factStatus: '官方/提供资料整理',
    sourceNote: '依据项目提供的品牌资料整理（保留原始注册链接格式）。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'u1s1',
    name: 'U1S1',
    affUrl: 'https://pkdj7.vipaff.cc/#/?code=WmE30CMh',
    couponCode: null,
    starterPriceCny: 168,
    starterTrafficGb: 288,
    billingType: '一次性不限时',
    plans: [{ name: '不限时包', priceCny: 168, billingCycle: '一次性不限时', trafficGb: 288 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['¥168.00 一次性不限时 288GB 流量包', '适合低频或备用线路需求'],
    tagline: '主打一次性不限时流量包的机场品牌，288GB 无需担心按月清零。',
    tags: ['不限时套餐', '备用线路'],
    factStatus: '官方/提供资料整理',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'ermaoyun',
    name: '二猫云',
    affUrl: 'https://vip.ermaoaff.com/#/?code=O5q9z8Tf',
    couponCode: null,
    starterPriceCny: 20,
    starterTrafficGb: 130,
    billingType: '月付',
    plans: [{ name: '基础月付套餐', priceCny: 20, billingCycle: '月付', trafficGb: 130 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['20 元/月 130GB 流量'],
    tagline: '20 元档提供 130GB 月流量，定位于日常稳定浏览与办公。',
    tags: ['20元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'edgenova',
    name: 'EdgeNova',
    englishName: 'EdgeNova',
    affUrl: 'https://everett7623.edgenovaaff.cc/#/register?code=tT3McfnN',
    couponCode: 'xk808',
    couponNote: '待核验：正文原注“暂无”，文末补充清单标注 xk808',
    starterPriceCny: 20,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [{ name: '基础月付套餐', priceCny: 20, billingCycle: '月付', trafficGb: 100 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['20 元/月 100GB', '文末补充优惠码 xk808（待核验）'],
    tagline: '面向常规月付需求的国际节点品牌，20 元档含 100GB 月流量。',
    tags: ['20元档', '有优惠码'],
    factStatus: '含待确认冲突',
    conflictNote: '原始资料正文写“优惠码：暂无”，文末优惠码清单写“Edgenova：xk808”，已保留待确认状态。',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'shanyue',
    name: '闪越',
    aliases: ['闪跃（文末优惠码清单写法）'],
    affUrl: 'https://jielun0227.flashleapaff.com/#/?code=uyTPETiU',
    couponCode: 'kuaili',
    couponNote: '待核验：文末清单写为“闪跃：kuaili”',
    starterPriceCny: 24,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: '闪动 (Flicker)', priceCny: 24, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['闪动套餐 ¥24.00/月 150GB', '文末对应优惠码 kuaili（待核验）'],
    tagline: '入门即包含 150GB 月流量的 24 元档机场服务。',
    tags: ['有优惠码', '150GB大流量'],
    factStatus: '含待确认冲突',
    conflictNote: '正文品牌名为“闪越”，文末优惠码清单为“闪跃：kuaili”，已保留待确认。',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'zhuguangyun',
    name: '逐光云',
    aliases: ['可信云（文末同码 kxy80 待确认）'],
    affUrl: 'https://yp76688.kosingaff.com/#/register?code=KJxZyDig',
    couponCode: 'kxy80',
    couponNote: '文末同码 kxy80 标注为“可信云”，品牌别称待确认',
    starterPriceCny: 15,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: '基础月付套餐', priceCny: 15, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['15 元/月 150GB（单 GB 约 ¥0.100）', '提供优惠码 kxy80'],
    tagline: '以 15 元 150GB 的高流量单价切入的性价比月付品牌。',
    tags: ['低单价', '150GB大流量', '有优惠码'],
    factStatus: '含待确认冲突',
    conflictNote: '正文名称为逐光云（码 kxy80），文末清单列“可信云：kxy80”，已保留待确认。',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'sujie',
    name: '速界',
    affUrl: 'https://lqy001.speedworldaff.com/#/?code=ysM6ozIh',
    couponCode: 'sujie888',
    couponNote: '待核验：正文原注“暂无”，文末清单标注 sujie888',
    starterPriceCny: 25,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: '基础月付套餐', priceCny: 25, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['25 元/月 150GB', '文末补充优惠码 sujie888（待核验）'],
    tagline: '25 元 150GB 标准月付方案。',
    tags: ['25元档', '有优惠码'],
    factStatus: '含待确认冲突',
    conflictNote: '原始资料正文写“优惠码：暂无”，文末优惠码清单写“速界：sujie888”，已保留待确认状态。',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'wuyoulianjie',
    name: '无忧链接',
    affUrl: 'https://vip02.worryfreeaff.com/#/?code=Ru9k7ocm',
    couponCode: null,
    starterPriceCny: 25,
    starterTrafficGb: null,
    billingType: '月付',
    plans: [{ name: '舒心链接', priceCny: 25, billingCycle: '月付', trafficGb: null }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['舒心链接 ¥25.00/月'],
    tagline: '提供「舒心链接」25 元基础月付套餐。',
    tags: ['25元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理；基础套餐流量额度待核查。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'lingmao',
    name: '灵猫',
    affUrl: 'https://kuaili080.civetaff.com/#/?code=uGNaHzV7',
    couponCode: null,
    starterPriceCny: 100,
    starterTrafficGb: 100,
    billingType: '一次性不限时',
    plans: [{ name: '不限时 Smail', priceCny: 100, billingCycle: '一次性不限时', trafficGb: 100 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['¥100.00 一次性不限时 100GB', '百元级轻量备用方案'],
    tagline: '提供百元级 100GB 不限时流量包，适合作为主力之外的备用线路。',
    tags: ['不限时套餐', '备用线路'],
    factStatus: '官方/提供资料整理',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'kuajie',
    name: '跨界',
    affUrl: 'https://vip02.kuajieaff.com/#/?code=dLp6LdHw',
    couponCode: null,
    starterPriceCny: 23.9,
    starterTrafficGb: 160,
    billingType: '月付',
    plans: [{ name: '轻云 Lite', priceCny: 23.9, billingCycle: '月付', trafficGb: 160 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['轻云 Lite ¥23.9/月 · 160GB'],
    tagline: '提供 160GB 轻云 Lite 入门套餐的中档月付机场。',
    tags: ['150GB+流量'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'flyv',
    name: '飞V',
    englishName: 'FlyV',
    affUrl: 'https://varnexa.flyvaff.com/#/?code=CRqkWKf1',
    couponCode: null,
    starterPriceCny: 25,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: 'FlyV 会员 - 入门方案', priceCny: 25, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['FlyV 会员入门方案 ¥25.00/月 150GB'],
    tagline: '25 元/月提供 150GB 流量配额的会员制订阅服务。',
    tags: ['25元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'laddercloud',
    name: '梯子云',
    englishName: 'LadderCloud',
    affUrl: 'https://varnexa.ladderaff.com/#/?code=TrwseiPX',
    couponCode: null,
    starterPriceCny: 25,
    starterTrafficGb: 125,
    billingType: '月付',
    plans: [{ name: '初阶网络·基础视界', priceCny: 25, billingCycle: '月付', trafficGb: 125 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['初阶网络·基础视界 ¥25.00/月 125GB'],
    tagline: '25 元月付包含 125GB 流量，适合日常网页检索与基础加速。',
    tags: ['25元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'wavenet',
    name: '浪网',
    englishName: 'WaveNet',
    affUrl: 'https://varnexa.wavenetaff.com/#/?code=EtUa3dVc',
    couponCode: null,
    starterPriceCny: 30,
    starterTrafficGb: 150,
    billingType: '月付',
    plans: [{ name: '浪网 入门', priceCny: 30, billingCycle: '月付', trafficGb: 150 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['浪网入门 ¥30.00/月 150GB'],
    tagline: '提供 30 元/月 150GB 入门订阅方案。',
    tags: ['30元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'lingdongyun',
    name: '灵动云',
    affUrl: 'https://varnexa.lingdongaff.com/#/?code=PJmSsDfJ',
    couponCode: null,
    starterPriceCny: 20,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [{ name: '灵动·拂风', priceCny: 20, billingCycle: '月付', trafficGb: 100 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['灵动·拂风 ¥20.00/月 100GB'],
    tagline: '主推 20 元百 G「拂风」套餐的标准月付机场。',
    tags: ['20元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'yinxingren',
    name: '隐形人',
    affUrl: 'https://varnexa.invisibleaff.com/#/?code=nLYV0HvD',
    couponCode: null,
    starterPriceCny: 24,
    starterTrafficGb: 144,
    billingType: '月付',
    plans: [{ name: '白银纪元', priceCny: 24, billingCycle: '月付', trafficGb: 144 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['白银纪元 ¥24/月 144GB'],
    tagline: '基础档「白银纪元」提供 144GB 月流量。',
    tags: ['25元内'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'shenxingjiasu',
    name: '神行加速',
    affUrl: 'https://fugui0077.shenxingaff.com/#/?code=ah9JbqpX',
    couponCode: 'sx0077',
    starterPriceCny: 19.88,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [{ name: '神行·性价比包', priceCny: 19.88, billingCycle: '月付', trafficGb: 100 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['¥19.88/月 100GB 性价比包', '支持优惠码 sx0077'],
    tagline: '主打 20 元内百 G 性价比入门方案，可使用优惠码 sx0077。',
    tags: ['20元内', '有优惠码'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'huanqiuti',
    name: '环球梯',
    affUrl: 'https://123pps01.huanqiutiaff.com/#/?code=ah9JbqpX',
    couponCode: 'hq66',
    starterPriceCny: 19,
    starterTrafficGb: 120,
    billingType: '月付',
    plans: [{ name: '环球轻享', priceCny: 19, billingCycle: '月付', trafficGb: 120 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['环球轻享 ¥19/月 120GB', '支持优惠码 hq66'],
    tagline: '19 元月付提供 120GB 流量，配备专属优惠码 hq66。',
    tags: ['20元内', '有优惠码'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'liulianyun',
    name: '榴莲云',
    affUrl: 'http://853vip01.liulianyunaff.com/#/?code=3fXIMN8g',
    couponCode: 'll88',
    starterPriceCny: 24,
    starterTrafficGb: 140,
    billingType: '月付',
    plans: [{ name: '小榴莲', priceCny: 24, billingCycle: '月付', trafficGb: 140 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['小榴莲 ¥24/月 140GB', '支持优惠码 ll88'],
    tagline: '24 元月付包含 140GB 流量，支持优惠码 ll88。',
    tags: ['有优惠码', '25元内'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理（保留原始 http:// 链接，访问时建议留意浏览器安全提示）。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'shandianshu',
    name: '闪电鼠',
    affUrl: 'https://eothvip01.shandianshuaff.com/#/?code=kfF5SFIV',
    couponCode: 'sd88',
    starterPriceCny: 19.88,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [{ name: '闪电鼠·性价版', priceCny: 19.88, billingCycle: '月付', trafficGb: 100, note: '日均低至 ¥0.66' }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['¥19.88/月 100GB（日均低至 ¥0.66）', '支持优惠码 sd88'],
    tagline: '强调日均低至 ¥0.66 的轻量月付机场，支持优惠码 sd88。',
    tags: ['20元内', '有优惠码'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'yunjiexian',
    name: '云界线',
    affUrl: 'https://youxia01.yunjiexianaff.com/#/?code=EEtGfjWP',
    couponCode: 'yjx888',
    starterPriceCny: 19.88,
    starterTrafficGb: 100,
    billingType: '月付',
    plans: [{ name: '云界线·性价包', priceCny: 19.88, billingCycle: '月付', trafficGb: 100 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['¥19.88/月 100GB', '支持优惠码 yjx888'],
    tagline: '20 元内百 G 档位服务商，提供优惠码 yjx888。',
    tags: ['20元内', '有优惠码'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  },
  {
    isTopSix: false,
    slug: 'quanqiuyun',
    name: '全球云',
    affUrl: 'https://sswdh.gcvipaff.com/#/?code=t8B4DkKZ',
    couponCode: null,
    starterPriceCny: 20,
    starterTrafficGb: 120,
    billingType: '月付',
    plans: [{ name: '基础月付套餐', priceCny: 20, billingCycle: '月付', trafficGb: 120 }],
    protocols: ['待核查'],
    routeArchitecture: '待核查',
    regions: '待核查',
    clientCompatibility: '待核查',
    aiStreamingInfo: '待核查',
    speedTestStatus: '暂未进行本站独立实测',
    highlights: ['20 元/月 120GB 流量'],
    tagline: '提供 20 元 120GB 标准月付方案。',
    tags: ['20元档'],
    factStatus: '部分字段待核查',
    sourceNote: '依据项目提供的品牌资料整理。',
    checkedAt: '2026-12-06'
  }
];

function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  const rand = mulberry32(hashSeed(seed));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function computeCompleteness(raw: RawBrand): { score: number; level: CompletenessLevel } {
  let score = 30; // base: name + affUrl + starterPrice
  if (raw.starterTrafficGb !== null) score += 15;
  if (raw.foundedYear) score += 10;
  if (raw.couponCode) score += 10;
  if (raw.protocols[0] !== '待核查') score += 10;
  if (!raw.routeArchitecture.startsWith('待核查')) score += 10;
  if (!raw.regions.startsWith('待核查')) score += 5;
  if (!raw.aiStreamingInfo.startsWith('待核查')) score += 10;

  const level: CompletenessLevel = score >= 75 ? '较高' : score >= 50 ? '中等' : '基础';
  return { score, level };
}

const SHUFFLED_REMAINING = deterministicShuffle(REMAINING_RAW, 'jichangjingxuan-2026-v1');

export const BRANDS: AirportBrand[] = [
  ...FIXED_TOP_SIX_RAW.map((raw, idx) => {
    const c = computeCompleteness(raw);
    return {
      ...raw,
      displayOrder: idx + 1,
      orderType: '固定前六商业顺序' as const,
      completenessScore: c.score,
      completenessLevel: c.level
    };
  }),
  ...SHUFFLED_REMAINING.map((raw, idx) => {
    const c = computeCompleteness(raw);
    return {
      ...raw,
      displayOrder: idx + 7,
      orderType: '固定种子随机顺序' as const,
      completenessScore: c.score,
      completenessLevel: c.level
    };
  })
];

export function getUnitPricePerGb(priceCny: number, trafficGb: number | null): string {
  if (!trafficGb || trafficGb <= 0) return '待核查';
  return `¥${(priceCny / trafficGb).toFixed(3)}/GB`;
}
