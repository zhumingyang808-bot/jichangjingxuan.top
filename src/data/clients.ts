export interface ClientApp {
  slug: string;
  name: string;
  platforms: string[];
  core: string;
  protocols: string[];
  status: '活跃维护' | '停更/历史版本';
  officialRepo: string;
  summary: string;
  steps: string[];
  pitfalls: string[];
}

export const CLIENTS: ClientApp[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo (Clash.Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    status: '活跃维护',
    officialRepo: 'https://github.com/clash-verge-rev/clash-verge-rev',
    summary: '目前桌面端最主流的 Mihomo 内核图形客户端，支持系统代理与 TUN 虚拟网卡模式，兼容绝大多数机场的 Clash/Mihomo 订阅格式。',
    steps: [
      '从官方 GitHub Releases 下载对应系统架构的安装包（Windows 常见为 x64-setup.exe，Apple Silicon Mac 选 arm64.dmg）。',
      '登录已购买的机场面板，复制「Clash / Mihomo 订阅链接」。',
      '打开 Clash Verge Rev，进入左侧「订阅 (Profiles)」，粘贴订阅链接并点击导入。',
      '选中导入后的订阅配置，在「设置 (Settings)」中开启「系统代理 (System Proxy)」或按需启用「TUN 模式」。',
      '进入「代理 (Proxies)」，选择「规则 (Rule)」模式并点击延迟测试图标，选择延迟正常的节点即可使用。'
    ],
    pitfalls: [
      '开启 TUN 模式在 Windows 上需要以管理员权限运行或安装服务模式（Service Mode）。',
      '若同时开启浏览器代理插件（如 SwitchyOmega）或系统杀毒软件防火墙，可能导致规则冲突或无法联网。'
    ]
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    core: '自研核心',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    status: '活跃维护',
    officialRepo: 'https://apps.apple.com/app/shadowrocket/id932747118',
    summary: 'iOS 生态普及率最高的轻量级代理工具，需使用非中国大陆区 Apple ID 在 App Store 购买下载。',
    steps: [
      '在 App Store 切换至外区 Apple ID 并搜索下载 Shadowrocket（注意核对开发者信息，谨防山寨应用）。',
      '在机场后台点击「一键导入 Shadowrocket」或手动复制通用/Shadowrocket 订阅链接。',
      '打开 Shadowrocket，点击右上角「+」，类型选择「Subscribe」，粘贴 URL 后保存。',
      '在「全局路由 (Global Routing)」中建议选择「配置 (Config)」，以实现国内外分流。',
      '点击顶部连接开关，首次使用需在系统弹窗中允许添加 VPN 配置并输入锁屏密码。'
    ],
    pitfalls: [
      '切勿使用来源不明的公共 Apple ID 登录手机 iCloud，仅在 App Store 内切换下载。',
      '部分机场订阅更新失败时，可检查本地时间是否准确，或开启「订阅更新时使用代理」。'
    ]
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Xray-core / sing-box / Mihomo',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    status: '活跃维护',
    officialRepo: 'https://github.com/2dust/v2rayN',
    summary: '老牌开源多内核桌面客户端，支持 Xray 与 sing-box 内核切换，适合偏好轻量或需要 VLESS Reality 等新协议的用户。',
    steps: [
      '前往 GitHub 2dust/v2rayN Releases 页面下载含核心的压缩包（如 v2rayN-windows-64-With-Core.zip）并解压到英文路径文件夹。',
      '右键以合适权限运行 v2rayN.exe，在「订阅分组 -> 订阅分组设置」中添加机场订阅 URL。',
      '点击「订阅分组 -> 更新全部订阅（不通过代理）」，拉取节点列表。',
      '选中一个节点按 Enter 设为活动服务器，在底部状态栏将系统代理设为「自动配置系统代理」，路由模式设为「绕过大陆」。'
    ],
    pitfalls: [
      '压缩包务必完整解压后再运行，不要直接在压缩软件预览窗口内双击启动。',
      '若系统时间与北京时间误差超过 90 秒，VMess/VLESS 节点将无法握手连接。'
    ]
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    platforms: ['Android'],
    core: 'Xray-core / sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    status: '活跃维护',
    officialRepo: 'https://github.com/2dust/v2rayNG',
    summary: 'Android 平台最常用的开源代理客户端，体积小巧、省电且支持分应用代理（Per-app Proxy）。',
    steps: [
      '从 GitHub Releases 或 Google Play 下载安装最新版 v2rayNG（arm64-v8a 适配绝大多数现代手机）。',
      '打开左上角菜单「订阅分组设置」，点击右上角「+」粘贴机场订阅链接并保存。',
      '返回主界面，点击右上角三点菜单「更新订阅」。',
      '点击「真连接测试」筛选可用节点，选中节点后点击右下角启动按钮即可。'
    ],
    pitfalls: [
      '国产定制 Android 系统（MIUI/HyperOS、ColorOS、HarmonyOS 等）需在电池设置中将 v2rayNG 设为「无限制/允许后台运行」，防止锁屏断连。'
    ]
  },
  {
    slug: 'flclash',
    name: 'FlClash / Mihomo Party',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    core: 'Mihomo (Clash.Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    status: '活跃维护',
    officialRepo: 'https://github.com/chen08209/FlClash',
    summary: '基于 Flutter 与 Mihomo 内核的跨平台新一代客户端，界面简洁，适合追求 Windows/Android 统一操作体验的用户。',
    steps: [
      '从官方仓库下载对应系统的安装包完成安装。',
      '在「配置 (Profiles)」页面通过 URL 导入机场提供的 Clash/Mihomo 订阅。',
      '在「代理」页测试节点延迟，根据需要开启「系统代理」或「TUN 虚拟网卡」。'
    ],
    pitfalls: [
      '与 Clash Verge Rev 一样，同一时间只保留一个代理客户端开启系统代理或 TUN，避免端口 7890/7897 冲突。'
    ]
  },
  {
    slug: 'stash',
    name: 'Stash',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    core: 'Clash/Mihomo 兼容规则引擎',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2'],
    status: '活跃维护',
    officialRepo: 'https://stash.ws/',
    summary: 'Apple 全生态的规则驱动代理工具，原生兼容 Clash YAML 配置文件，支持策略组、覆写脚本与 Apple TV。',
    steps: [
      '通过非大陆区 App Store 安装 Stash。',
      '在机场面板复制「Clash 订阅链接」或使用一键导入 Stash。',
      '在 Stash「配置文件」中粘贴订阅并下载，启用规则模式连接即可。'
    ],
    pitfalls: [
      'Stash 为付费买断或订阅制工具（以 App Store 当期定价为准），购买前确认机场是否提供兼容 Clash 的配置文件。'
    ]
  },
  {
    slug: 'mihomo',
    name: 'Mihomo（原 Clash.Meta 命令行核心）',
    platforms: ['Windows', 'macOS', 'Linux', 'OpenWrt'],
    core: '命令行核心（非独立 GUI）',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard'],
    status: '活跃维护',
    officialRepo: 'https://github.com/MetaCubeX/mihomo',
    summary: '目前最主流的开源规则代理核心引擎，被 Clash Verge Rev、FlClash、OpenClash 等众多客户端内置调用，适合服务器与软路由部署。',
    steps: [
      '明确区分：桌面日常用户建议直接安装集成 Mihomo 的图形客户端（如 Clash Verge Rev），服务器/Linux 用户再直接部署命令行核心。',
      '从 MetaCubeX/mihomo GitHub Releases 下载对应 CPU 架构（amd64/arm64）的二进制文件。',
      '准备符合 Mihomo 语法的 config.yaml（含 proxies、proxy-groups、rules 与 dns 段）。',
      '运行 `./mihomo -d ./config` 启动核心，并配合 Metacubexd 等 Web 面板管理节点。'
    ],
    pitfalls: [
      '命令行核心不包含系统托盘界面，需要自行配置 systemd 守护进程与系统代理环境变量。'
    ]
  },
  {
    slug: 'sing-box',
    name: 'sing-box（通用代理平台与核心）',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Apple TV'],
    core: 'sing-box 统一核心（JSON 配置）',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard'],
    status: '活跃维护',
    officialRepo: 'https://github.com/SagerNet/sing-box',
    summary: '新一代高性能通用代理平台，提供官方移动端/桌面端应用与命令行核心，采用严谨的 JSON 规则与路由配置。',
    steps: [
      '移动端可通过官方 App Store（非大陆区）或 GitHub Releases 安装 SagerNet 官方 sing-box 应用。',
      '在机场面板确认是否直接提供 sing-box JSON 订阅链接（若仅提供 Clash YAML，则优先使用 Mihomo 系客户端）。',
      '在 sing-box 中新建 Remote Profile，填入订阅 URL 并启用自动更新。',
      '启动服务并检查日志，确认路由规则（rule_set）正常加载。'
    ],
    pitfalls: [
      'sing-box 版本迭代较快，跨大版本升级时可能存在 JSON 字段弃用变更，升级前请查阅官方 Migration 文档。'
    ]
  },
  {
    slug: 'hiddify',
    name: 'Hiddify（跨平台全能客户端）',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'WireGuard'],
    status: '活跃维护',
    officialRepo: 'https://github.com/hiddify/hiddify-app',
    summary: '基于 sing-box 内核打造的开源全平台图形客户端，界面简洁直观，适合希望在手机与电脑上使用同一款免费软件的新手。',
    steps: [
      '前往 GitHub hiddify/hiddify-app Releases 或官方应用商店下载对应平台的安装包。',
      '打开 Hiddify，首次启动在区域（Region）设置中选择「中国（cn）」以启用基础国内外分流规则。',
      '点击首页「+ 新的配置文件」->「从剪贴板添加」，自动识别已复制的机场订阅链接。',
      '回到主页点击中央连接按钮，可在「代理」页面手动测速并切换不同地区节点。'
    ],
    pitfalls: [
      '部分机场针对 Clash 定制的复杂策略组在 Hiddify 中会以简化分组呈现，如需精细规则分流可优先考虑 Clash Verge Rev 或 Stash。'
    ]
  },
  {
    slug: 'karing',
    name: 'Karing（轻量跨平台规则代理）',
    platforms: ['Windows', 'macOS', 'iOS', 'Android', 'tvOS'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    status: '活跃维护',
    officialRepo: 'https://github.com/KaringX/karing',
    summary: '面向新手与多设备用户的轻量 sing-box 图形客户端，原生兼容 Clash 与 sing-box 订阅格式，并支持 iOS 与 Apple TV。',
    steps: [
      '从官方 GitHub Releases 或外区 App Store 下载安装 Karing。',
      '进入「添加配置」->「添加配置链接」，粘贴机场订阅 URL 并保存。',
      '在设置中确认分流区域设为「中国大陆」，开启默认规则模式。',
      '返回主界面开启连接开关，通过节点列表测试真连接延迟后选定常用地区。'
    ],
    pitfalls: [
      '导入多个机场订阅时注意区分当前激活的配置文件，避免误选已过期订阅。'
    ]
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X（圈 X）',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    core: '自研规则与重写引擎',
    protocols: ['VMess', 'Trojan', 'Shadowsocks', 'VLESS (部分版本)'],
    status: '活跃维护',
    officialRepo: 'https://apps.apple.com/app/quantumult-x/id1443988620',
    summary: 'iOS 进阶用户常用的网络调试与规则分流工具，具备强大的 HTTP 重写（Rewrite）、脚本（Script）与多策略组编排能力。',
    steps: [
      '通过非大陆区 App Store 购买并安装 Quantumult X。',
      '点击右下角风车图标进入设置 ->「节点」->「资源（节点订阅）」，点击右上角添加机场的 Quantumult X 专用订阅链接。',
      '在「分流」中启用或导入适合自己的规则集，将首页运行模式设为「分流模式」。',
      '长按首页节点组可测速并切换具体地区节点。'
    ],
    pitfalls: [
      'Quantumult X 对最新协议（如 Hysteria2、VLESS Reality）的兼容进度需以 App Store 当期更新日志为准，使用前请确认机场提供对应格式。'
    ]
  },
  {
    slug: 'openclash',
    name: 'OpenClash（OpenWrt 软路由插件）',
    platforms: ['OpenWrt / 软路由'],
    core: 'Mihomo (Clash.Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC'],
    status: '活跃维护',
    officialRepo: 'https://github.com/vernesong/OpenClash',
    summary: '部署在 OpenWrt 路由器上的透明代理插件，实现全屋设备（电视、游戏主机、手机、电脑）无需逐台安装客户端即可分流上网。',
    steps: [
      '确认 OpenWrt 路由器架构（x86_64 / arm64）及剩余闪存空间充足，通过官方文档安装 luci-app-openclash 及 Mihomo 内核。',
      '进入 OpenWrt 后台「服务 -> OpenClash -> 配置订阅」，新增机场 Clash 订阅链接并勾选自动更新。',
      '在「插件设置 -> 模式设置」中选择 Fake-IP（增强）或 Redir-Host 模式，并核对本地 DNS 劫持设置。',
      '点击「应用配置」启动 OpenClash，通过控制面板（Yacd/Metacubexd）测试节点并观察局域网设备访问是否正常。'
    ],
    pitfalls: [
      '软路由配置错误可能导致全家断网，操作前务必保留一份原厂配置备份，并避免在低性能百元硬路由上开启高并发加密转发。'
    ]
  }
];
