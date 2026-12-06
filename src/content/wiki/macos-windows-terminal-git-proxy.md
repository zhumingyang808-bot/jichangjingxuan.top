---
title: "Windows / macOS 终端命令行（Git / npm / curl / pip）走代理完整教程"
description: "解决浏览器可以科学上网但终端 git clone、npm install、pip 与 curl 依然超时报错的两种标准方案。"
category: "客户端与分流"
publishedAt: "2026-12-06"
updatedAt: "2026-12-06"
readingMinutes: 12
keywords: ["终端代理", "git代理", "npm代理", "TUN模式", "PowerShell代理"]
---

**核心结论：** 浏览器能正常访问 Google，但终端里的 `git clone`、`npm install`、`pip install`、`curl` 或 `brew` 依然连接超时，根本原因是**操作系统“系统代理（System Proxy）”仅对主动读取系统设置的图形化应用（如浏览器）生效，大多数命令行工具默认完全忽略系统代理**。开发者有两种标准解法：**方案 A** 是在 [Clash Verge Rev](/clients/clash-verge-rev/) 等客户端中开启 **TUN 虚拟网卡模式**，在网络层全自动接管所有终端流量；**方案 B** 是在当前终端会话中按需导出 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量，并配合工具专项配置实现精准控制。

---

## 一、为什么浏览器能科学上网，终端命令却一直超时？

理解底层机制能帮你一劳永逸地解决各种开发环境网络问题。当你点击桌面端代理客户端的“开启系统代理”开关时，客户端实际上只是向 Windows 注册表（Internet Settings）或 macOS 系统网络偏好设置写入了一组本地代理地址（例如 `127.0.0.1:7897`）。

- **浏览器（Chrome / Edge / Safari / Firefox）：** 启动时会主动查询操作系统的代理配置，因此能立刻把请求发往本地代理端口。
- **终端命令行工具（Git / curl / wget / pip / npm / Go / Cargo / Docker）：** 绝大多数跨平台 CLI 工具遵循 Unix 传统，**只认当前 Shell 进程的环境变量（`http_proxy`、`https_proxy`、`all_proxy`）或自身独立的配置文件**，不会去读取 Windows 注册表或 macOS 图形化系统代理。
- **SSH 协议（如 `git@github.com`）：** SSH 运行在纯 TCP 22 端口之上，既不走系统代理，也**不读取 `HTTP_PROXY` 环境变量**，必须借助 TUN 虚拟网卡接管，或在 `~/.ssh/config` 中显式配置 `ProxyCommand`。

因此，遇到“浏览器通、终端不通”并不是机场节点坏了，而是流量根本没进入你的本地代理客户端。关于系统代理与虚拟网卡机制的完整对比，可延伸阅读 [系统代理 vs TUN 模式深度解析](/wiki/clash-system-proxy-vs-tun-mode/)。

### 主流开发工具默认代理读取机制速查表

在动手配置之前，先看懂你日常使用的各类命令行工具究竟认哪种代理方式，能少走 80% 的弯路：

| 开发工具 / 运行环境 | 是否读取操作系统“系统代理” | 是否读取终端 `HTTP_PROXY` 环境变量 | 是否需要单独写配置文件 | 开启 TUN 虚拟网卡能否直接接管 |
| --- | --- | --- | --- | --- |
| **浏览器（Chrome / Edge / Safari）** | 支持 | 不直接依赖 | 否 | 可以 |
| **`curl` / `wget` / `Homebrew`** | 否 | **原生支持** | 否 | 可以 |
| **Git（HTTPS 仓库链接）** | 否 | **原生支持** | 可选（`git config` 精准按域名配置） | 可以 |
| **Git（SSH 协议 `git@github.com`）** | 否 | **不支持** | **需要**（`~/.ssh/config` 配 `ProxyCommand`） | 可以（无需改 SSH 配置） |
| **`npm` / `pnpm` / `yarn` / `pip` / `uv`** | 否 | **原生支持** | 可选（也可切国内镜像源替代代理） | 可以 |
| **`docker pull`（后台守护进程）** | 否 | **不支持终端临时变量** | **需要**（Docker Desktop 设置或 systemd 配置） | 通常可以（视容器网络模式而定） |
| **WSL2（Linux 子系统）** | 否 | 需在 WSL2 内部单独设置 | 建议在 `.wslconfig` 开启镜像网络模式 | **镜像模式下完美直接接管** |

---

## 二、两种主流方案对比：TUN 虚拟网卡 vs 环境变量/独立配置

选择哪种方案取决于你的开发习惯与网络环境。下表对比了三种常见配置思路的优缺点：

| 方案类型 | 实现原理 | 优点 | 局限与注意事项 | 适用人群 |
| --- | --- | --- | --- | --- |
| **方案 A：TUN 虚拟网卡模式** | 在操作系统底层创建虚拟网卡，按路由表接管全部 TCP/UDP 流量 | **最省心：** PowerShell、Terminal、Git SSH、WSL2、Docker、IDE 终端几乎全部开箱即用，无需逐个敲环境变量 | 需要安装并授权系统服务（管理员/Root 权限）；极少数企业内网 VPN 存在路由冲突 | **90% 的日常开发者**、高频使用多种语言生态与容器的用户 |
| **方案 B：终端会话环境变量** | 在当前终端窗口手动设置 `HTTP_PROXY` / `HTTPS_PROXY` | 极其轻量、无全局副作用、随用随开、关掉窗口自动失效，不影响公司内网或其他软件 | 仅对当前终端会话生效；不支持原生 SSH（需额外配置）；忘记设 `NO_PROXY` 可能影响本地 `localhost` 调试 | 需要精细隔离公司内网、或同时连接企业 VPN 的开发者 |
| **方案 C：单工具持久化配置** | 仅针对 `git`、`npm`、`ssh` 等写入各自的配置文件 | 精准控制单一工具的走线策略，互不干扰 | 容易遗忘！一旦关闭本地代理客户端，未清理的持久化代理会导致该工具彻底报 `Connection refused` | 仅固定需要给 Git 或特定包管理器走代理的场景 |

---

## 三、方案 A：通过 Clash Verge Rev 开启 TUN 模式（全局无缝接管）

如果你不想在每次打开终端时反复敲命令，也不想给 Git、npm、pip、Homebrew、Cargo、Docker 逐个写配置，直接开启 **TUN 模式**是最高效的做法。以目前桌面端最主流的 [Clash Verge Rev](/clients/clash-verge-rev/) 为例：

### 1. 安装并启用服务模式（Service Mode）
TUN 虚拟网卡需要操作系统底层网络权限，因此必须先安装系统服务：
- 打开 Clash Verge Rev → 进入左侧「设置（Settings）」；
- 找到「服务模式（Service Mode）」，点击右侧安装图标，在 Windows UAC 弹窗或 macOS 密码提示框中授权安装；
- 确认服务状态显示为绿色“运行中（Active）”。

### 2. 开启 TUN 模式并核对核心参数
- 在「设置」中找到「虚拟网卡模式（Tun Mode）」，点击开启；
- 点击 TUN 旁边的齿轮图标检查高级参数：
  - **堆栈（Stack）：** Windows 与 macOS 推荐优先使用 `Mixed`（混合堆栈，兼顾性能与兼容性）或 `System`；若遇到偶发丢包或兼容性问题可切换为 `gVisor`；
  - **自动路由（Auto Route）与自动检测接口（Auto Detect Interface）：** 保持开启；
  - **DNS 劫持（DNS Hijack）：** 保持 `any:53` 开启，确保终端发出的域名解析请求统一进入代理内核分流。

### 3. 开启 TUN 后如何避免国内镜像源绕路？
开启 TUN 后，所有终端流量都会先经过代理客户端的规则引擎。只要你的运行模式处于 **Rule（规则模式）**，国内主流镜像站（如清华源、阿里云、腾讯源、国内私有 GitLab）依然会命中直连规则走 `DIRECT`，而 GitHub、PyPI、npm 官方源、Docker Hub、Hugging Face 等海外开发资源则自动走代理节点。关于开发者的专属分流策略与 AI 编程助手（Cursor / Copilot）路由配置，可参考 [Cursor / Copilot / GitHub 开发者分流指南](/wiki/cursor-copilot-github-developer-routing/)。

---

## 四、方案 B：Windows / macOS 终端环境变量与一键快捷开关

当你因为公司内网 VPN 冲突而无法开启 TUN 模式，或只想让某一个终端窗口临时走代理时，环境变量是最干净的标准方案。

### 第一步：先确认你的代理客户端本地端口号
不同客户端的默认混合端口（Mixed Port）不同，**切勿盲目照抄端口号**：
- **Clash Verge Rev：** 默认常为 `7897`（部分旧配置为 `7890`）；
- **v2rayN：** 默认 HTTP/SOCKS 端口常为 `10808` 或 `10809`；
- **Stash / FlClash / sing-box：** 请在客户端「设置 → 端口设置」中查看当前监听的实际端口号。下文均以 `7897` 为例，使用时请替换为你本机的真实端口。

### 第二步：临时生效命令（仅对当前终端窗口有效）
- **macOS / Linux（zsh / bash）：**
  ```bash
  export http_proxy="http://127.0.0.1:7897"
  export https_proxy="http://127.0.0.1:7897"
  export all_proxy="socks5://127.0.0.1:7897"
  export no_proxy="localhost,127.0.0.1,::1,.local"
  ```
- **Windows PowerShell：**
  ```powershell
  $env:HTTP_PROXY="http://127.0.0.1:7897"
  $env:HTTPS_PROXY="http://127.0.0.1:7897"
  $env:NO_PROXY="localhost,127.0.0.1,::1"
  ```
- **Windows CMD（命令提示符）：**
  ```cmd
  set http_proxy=http://127.0.0.1:7897
  set https_proxy=http://127.0.0.1:7897
  ```

### 第三步：强烈建议配置 `proxy_on` / `proxy_off` 快捷函数
每次手动敲四行环境变量非常麻烦，直接写进 Shell 配置文件，以后只需输入 `proxy_on` 一秒开启、输入 `proxy_off` 一秒还原：

- **macOS（编辑 `~/.zshrc`，保存后执行 `source ~/.zshrc`）：**
  ```bash
  proxy_on() {
    export http_proxy="http://127.0.0.1:7897"
    export https_proxy="http://127.0.0.1:7897"
    export all_proxy="socks5://127.0.0.1:7897"
    export HTTP_PROXY="$http_proxy"
    export HTTPS_PROXY="$https_proxy"
    export ALL_PROXY="$all_proxy"
    export NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,192.168.0.0/16"
    echo "终端代理已开启 (127.0.0.1:7897)"
  }

  proxy_off() {
    unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY
    echo "终端代理已关闭"
  }
  ```

- **Windows PowerShell（运行 `notepad $PROFILE` 打开配置文件并添加）：**
  ```powershell
  function proxy_on {
    $env:HTTP_PROXY="http://127.0.0.1:7897"
    $env:HTTPS_PROXY="http://127.0.0.1:7897"
    $env:NO_PROXY="localhost,127.0.0.1,::1"
    Write-Host "PowerShell 代理已开启 (127.0.0.1:7897)" -ForegroundColor Green
  }

  function proxy_off {
    Remove-Item Env:HTTP_PROXY -ErrorAction SilentlyContinue
    Remove-Item Env:HTTPS_PROXY -ErrorAction SilentlyContinue
    Write-Host "PowerShell 代理已关闭" -ForegroundColor Yellow
  }
  ```

> **关键提醒：** 注意同时设置 `NO_PROXY`（包含 `localhost,127.0.0.1`），否则当你本地启动前端开发服务器、FastAPI 后端或连接本地数据库时，某些 CLI 工具会把 `127.0.0.1` 的本地调试请求也错误地绕道发给代理客户端导致报错！

### 环境变量配置的两个高频隐藏细节
1. **大小写兼容性问题（Linux / macOS 必看）：** 在类 Unix 系统中，环境变量名严格区分大小写。`curl` 和大部分 GNU 工具习惯读取小写的 `http_proxy` / `https_proxy`，而部分 Go 程序、Python 脚本和 Node.js 库则优先读取大写的 `HTTP_PROXY` / `HTTPS_PROXY`。这也是为什么上面的 `proxy_on` 函数同时导出了大小写两套变量，确保所有工具无死角识别。Windows 系统不区分环境变量大小写，只写大写即可。
2. **Windows PowerShell 首次启用 `$PROFILE` 报错权限不足：** 如果你是第一次在 Windows 上编辑 PowerShell 配置文件，重启终端时可能会提示“因为在此系统上禁止运行脚本，无法加载文件”。这是因为 Windows 默认的安全执行策略限制了本地脚本运行。只需在 PowerShell 中执行一次 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` 并确认，即可安全放行你自己的 `$PROFILE` 脚本，后续每次打开终端就能直接输入 `proxy_on` 与 `proxy_off`。

---

## 五、常见开发工具专项代理配置（Git / SSH / npm / pip / Docker）

如果你不希望开启全局环境变量，而是想精准控制某个常用工具，可以参考以下标准配置：

### 1. Git HTTPS 协议代理（仅针对 `github.com`，不影响公司内网 GitLab）
很多人用 `git config --global http.proxy` 把所有仓库都走了代理，结果拉取公司内网仓库时全部报错。**更优雅的做法是只针对 `github.com` 域名单独生效：**
```bash
git config --global http.https://github.com.proxy http://127.0.0.1:7897
```
如果以后想取消该配置，只需执行：
```bash
git config --global --unset http.https://github.com.proxy
```

### 2. Git SSH 协议代理（解决 `git@github.com` 超时）
SSH 走 22 端口，默认不读 `HTTP_PROXY`。在未开启 TUN 模式时，编辑 `~/.ssh/config`（Windows 在 `C:\Users\<你的用户名>\.ssh\config`）：
- **macOS / Linux：**
  ```sshconfig
  Host github.com
    HostName ssh.github.com
    Port 443
    User git
    ProxyCommand nc -X connect -x 127.0.0.1:7897 %h %p
  ```
- **Windows（使用 Git for Windows 自带的 `connect.exe`）：**
  ```sshconfig
  Host github.com
    HostName ssh.github.com
    Port 443
    User git
    ProxyCommand "C:\Program Files\Git\mingw64\bin\connect.exe" -H 127.0.0.1:7897 %h %p
  ```
*(注：使用 `ssh.github.com` 的 443 端口能大幅减少企业防火墙或部分中转线路对 22 端口的拦截。)*

### 3. npm / pnpm / pip / uv / Homebrew / Go
- **npm / pnpm / yarn：** 现代版本的 npm/pnpm 会自动读取终端环境变量 `HTTP_PROXY` / `HTTPS_PROXY`。只有在极少数旧版本或需要固定配置时才需手动设置 `npm config set proxy`。**提醒：** 如果你已经把 npm/pip 切换到了国内镜像源，下载国内源时不需要走代理，避免白耗跨境流量。
- **pip / uv：** 均原生完美支持当前终端的 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量，运行 `proxy_on` 后直接执行 `pip install` 或 `uv sync` 即可。
- **Homebrew（macOS）：** 原生支持 `HTTP_PROXY` / `HTTPS_PROXY` / `ALL_PROXY`，开启 `proxy_on` 后执行 `brew update` 或 `brew install` 即可提速。
- **Go 语言：** 除了环境变量代理外，国内开发者通常设置 `go env -w GOPROXY=https://goproxy.cn,direct` 即可极速拉取公共依赖；拉取私有或海外最新模块时再开启终端代理。

### 4. Docker 拉取镜像代理
Docker 的 `docker pull` 是由后台的 Docker Daemon 守护进程发起的，**不会读取你终端窗口里的 `HTTP_PROXY` 环境变量！**
- **Windows / macOS（Docker Desktop）：** 打开 Docker Desktop → `Settings` → `Resources` → `Proxies`，开启 `Manual proxy configuration`，填入 `http://127.0.0.1:7897` 并点击 `Apply & Restart`（若已开启桌面端 TUN 模式，通常可直接透传无需手动填）。
- **Linux 服务器或无界面 Docker Engine：** 需在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 中写入 `Environment="HTTP_PROXY=..."` 与 `Environment="HTTPS_PROXY=..."`，保存后执行 `systemctl daemon-reload && systemctl restart docker` 使其对拉取镜像生效。

### 5. 其他高频语言与 AI 开发生态补充（Java / Rust / Python AI SDK）
- **Java（Maven / Gradle）：** 这两款构建工具通常不自动读取终端的 `HTTP_PROXY`。Maven 需要在 `~/.m2/settings.xml` 的 `<proxies>` 节点中显式声明代理主机与端口；Gradle 则可在 `~/.gradle/gradle.properties` 中写入 `systemProp.http.proxyHost=127.0.0.1` 与对应端口参数。如果只是下载公共依赖，优先配置国内中央仓库镜像速度更快；只有拉取海外私有仓库时才需要开启代理。
- **Rust（Cargo / rustup）：** `rustup` 和 `cargo` 原生支持 `HTTPS_PROXY` 环境变量；此外你也可以在 `~/.cargo/config.toml` 的 `[http]` 段中单独配置 `proxy`。
- **Python AI 开发（OpenAI SDK / Anthropic SDK / Hugging Face）：** 现代 Python 的 `httpx` 与 `requests` 库默认会自动读取终端的 `HTTP_PROXY` / `HTTPS_PROXY`；但要特别注意，如果你的本地代理客户端同时设置了 `ALL_PROXY=socks5://...`，部分 Python 环境在缺少 `socksio` 或 `PySocks` 依赖时会报 `Missing dependencies for SOCKS support`。遇到该报错时，只需取消 `ALL_PROXY` 只保留 `http://` 协议头的代理变量，或安装 `pip install httpx[socks]` 即可立刻解决。

---

## 六、WSL2、远程开发与企业内网 VPN 共存避坑指南

Windows 开发者在使用 **WSL2（Ubuntu 等 Linux 子系统）** 或在公司办公网环境中开发时，最容易遇到网络环路与路由冲突，按以下要点处理即可彻底避坑：

1. **WSL2 最优解法（Windows 11 22H2+）：开启镜像网络模式（Mirrored Mode）**
   在 Windows 用户目录 `C:\Users\<用户名>\.wslconfig` 中写入：
   ```ini
   [wsl2]
   networkingMode=mirrored
   autoProxy=true
   ```
   保存后在 PowerShell 执行 `wsl --shutdown` 重启 WSL。开启镜像网络模式后，WSL2 与 Windows 宿主机共享 `127.0.0.1` 回环地址，既能直接享用宿主机的 TUN 模式，也能直接在 WSL2 里使用 `127.0.0.1:7897`！
2. **传统 NAT 模式解法：** 若系统版本较旧未启用镜像模式，则需在宿主机代理客户端中开启 **「允许局域网连接（Allow LAN）」**，在 Windows 防火墙放行对应端口，并在 WSL2 内将代理指向宿主机网关 IP（而非 `127.0.0.1`）。
3. **VS Code / Cursor 编辑器代理：** 如果已开启 TUN 模式，IDE 及其内置终端、扩展市场和 AI 补全均可直接连通；若仅用系统代理，可在 IDE 设置中搜索 `http.proxy` 填入 `http://127.0.0.1:7897` 并勾选 `Proxy Support: override`。
4. **公司内网 VPN 与个人代理共存策略：** 许多企业要求使用 Cisco AnyConnect、GlobalProtect、EasyConnect 或 WireGuard 接入内网。这类企业 VPN 同样会在系统底层创建虚拟网卡并修改路由表，与个人代理的 **TUN 模式同时开启极易互相抢占路由，导致内外网双双瘫痪**。最稳妥的共存方案是：**连接企业 VPN 时关闭个人客户端的 TUN 模式**，改用“系统代理 + 终端 `proxy_on` 环境变量”，并在 `NO_PROXY` 中把公司内网域名后缀（如 `.internal,.corp.company.com`）与私有网段（`10.0.0.0/8,172.16.0.0/12,192.168.0.0/16`）全部加入直连白名单，实现办公内网与海外开发文档互不干扰。

---

## 七、终端代理验证命令与高频报错排查分支

配置完成后，用下面三条标准命令即可 10 秒验证是否真正生效：

```bash
# 1. 验证 HTTP/HTTPS 代理连通性（返回 HTTP/2 200 即成功）
curl -I https://www.google.com

# 2. 查看当前终端实际出口 IP 与归属地
curl -s https://ipinfo.io/json

# 3. 验证 GitHub SSH 通道是否打通
ssh -T git@github.com
```

### 高频报错速查与排查分支

- **报错 1：`curl: (7) Failed to connect to 127.0.0.1 port 7897: Connection refused`**
  - **原因：** 代理客户端未启动，或者你填的端口号与客户端实际监听端口不一致。
  - **解决：** 打开代理客户端确认已运行，核对设置页里的混合端口号，重新执行 `proxy_on` 或修改 `git config`。

- **报错 2：`SSL/TLS handshake failure` 或 `wrong version number` / `Proxy CONNECT aborted`**
  - **原因：** 90% 是因为把 `https_proxy` 的值错写成了 `https://127.0.0.1:7897`！
  - **解决：** 代理客户端在本地监听的是明文 HTTP 代理端口，**无论代理 HTTP 还是 HTTPS 流量，协议头都必须写成 `http://127.0.0.1:端口`**（注意没有 `s`），立刻改回 `http://` 即可解决。

- **报错 3：本地开发访问 `localhost:3000` 或内网 IP 时突然报 `502 Bad Gateway`**
  - **原因：** 终端设置了 `HTTP_PROXY` 但漏配了 `NO_PROXY`，导致访问本地调试服务的请求被发给了代理客户端。
  - **解决：** 立即补充 `NO_PROXY="localhost,127.0.0.1,::1"`，或临时运行 `proxy_off`。

- **报错 4：已经开启 TUN 模式，但 `curl` 依然超时**
  - **排查顺序：** 先检查系统是否残留了指向旧端口或已关闭端口的全局环境变量（执行 `env | grep -i proxy` 或在 PowerShell 执行 `Get-ChildItem Env:*PROXY*` 排查残留）；如果存在错误的环境变量，CLI 工具会优先走失效的环境变量而报错，清空残留变量即可让 TUN 正常接管。更多客户端选型与基础排障可查看 [全平台客户端导航](/clients/) 与 [全部节点超时变红排查指南](/wiki/all-nodes-timeout-red-fix/)。

- **进阶排障技巧：精准定位究竟卡在 DNS、代理连接还是目标源站**
  当 `git clone` 或 `curl` 既不立刻报错又一直卡住不动时，可以临时打开详细调试日志直接看清卡顿阶段：
  - 在排查 Git 拉取超时时，在命令前加上调试环境变量（例如 macOS/Linux 执行 `GIT_CURL_VERBOSE=1 git ls-remote https://github.com/git/git.git`），终端会逐行打印实际连接的代理 IP、端口以及 TLS 握手详情，一眼就能看出是否走对了本地端口；
  - 在排查普通 HTTP/HTTPS 接口慢时，使用 `curl -v https://www.google.com` 观察 `* Trying 127.0.0.1:7897...` 是否出现。如果日志里直接尝试连接海外真实 IP 而完全没有经过 `127.0.0.1`，说明当前终端环境变量未生效或已被子 Shell 覆盖；如果已经连上本地代理却在 `CONNECT` 阶段超时，则说明问题出在当前所选机场节点本身，直接切换地区节点即可。

---

## 八、国内镜像源与代理的合理分工，以及团队协作防坑清单

对于高频执行依赖安装、容器构建和开源模型下载的开发者而言，**“能走代理”不代表“所有下载都应该走代理”**。动辄几个 GB 的 Docker 镜像、PyTorch CUDA 依赖包或大型数据集，如果全部通过按量计费的跨境代理节点拉取，不仅浪费月度流量配额，在晚高峰时也未必比国内高速 CDN 镜像站更快。建立“国内镜像为主、海外代理兜底”的组合习惯，能同时兼顾速度与流量成本：

| 常见开发资源类型 | 优先推荐加速方案 | 什么时候必须开启终端代理 |
| --- | --- | --- |
| **Python 常规开源库（pip / uv）** | 日常优先使用清华/阿里云等国内 PyPI 镜像源，不消耗机场流量 | 需要安装刚刚发布尚未同步到国内镜像的最新版本、或拉取 GitHub 源码依赖包时 |
| **Node.js 生态（npm / pnpm / yarn）** | 常规包使用国内 npmmirror 镜像源，极速且稳定 | 安装包含海外二进制预编译文件（如 Electron、sharp、Playwright 浏览器内核）且从 GitHub Releases 下载时 |
| **Go / Rust / Java 公共依赖** | 配置 `GOPROXY=https://goproxy.cn,direct` 或国内 Maven/Rustup 镜像 | 拉取企业海外私有模块、GitHub Private Repo 或冷门未缓存包时 |
| **GitHub 代码仓库与 AI 接口调用** | **必须走稳定代理节点**（不建议长期依赖不稳定的第三方 GitHub 反代站） | 涉及 `git push` 私有代码、SSH 密钥认证、调用 OpenAI / Anthropic / Gemini API 时务必使用可靠代理 |
| **Hugging Face 模型与 Docker 镜像** | 超大体积开源权重可评估可信镜像站或高速不限流节点 | 拉取受限门控模型（需携带 HF Token）或官方最新基础镜像时开启代理并留意套餐流量余额 |

### 团队协作与工程配置的四条防坑红线

在配置本地代理时，切记把代理设置严格限制在**个人用户级环境**，绝不要污染团队共享的代码仓库：

- [ ] **绝不把本地代理地址写进项目级配置文件并提交 Git：** 切勿在项目根目录的 `.npmrc`、`pip.conf`、`gradle.properties` 或 `.git/config` 中硬编码 `127.0.0.1:7897` 后推送到远程仓库，否则会导致团队其他成员以及 CI/CD 自动化构建流水线大面积报连接拒绝错误。
- [ ] **构建 Docker 镜像时用 `--build-arg` 临时传参，不要写死 `ENV HTTP_PROXY`：** 如果在 `Dockerfile` 里用 `ENV` 写死了本机代理地址，打包出来的生产镜像在部署到云服务器后，容器内所有外部请求都会指向不存在的本地端口而彻底失灵；正确做法仅在本地构建阶段通过 `docker build --build-arg HTTP_PROXY=...` 临时注入。
- [ ] **核对代理套餐与节点稳定性，减少大包中途断流：** 开发者拉取大型依赖或持续调用 AI 编程助手，最怕廉价节点晚高峰丢包导致 `EOF` 或 `TLS handshake timeout` 前功尽弃。如果尚未选定适合开发的稳定线路，可在 [套餐价格表](/pricing/) 与 [场景化推荐榜单](/recommend/) 中优先筛选低丢包专线或高口碑月付套餐。
- [ ] **上线前执行最终五步自检：** 1. 确认客户端运行且混合端口无误；2. 确认 `HTTPS_PROXY` 使用 `http://` 而非 `https://`；3. 确认 `NO_PROXY` 已放行 `localhost` 与公司内网段；4. 连接公司 VPN 时已关闭个人 TUN 避免路由冲突；5. 使用 `curl -I https://www.google.com` 验证返回状态码正常。

