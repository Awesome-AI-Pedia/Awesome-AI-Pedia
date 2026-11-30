# dsh-ego-browser

仓库地址：https://github.com/omdsh-dev/dsh-ego-browser  
npm：`dsh-ego-browser`  
当前版本：`v0.15.3`  
许可证：插件本体 `GPL-3.0-only`；内置 `ego-lite` runtime 为 MIT；FFmpeg 仅在用户主动启用后下载，遵循 `GPL-3.0-or-later`。

## 是什么

`dsh-ego-browser` 是一个 DeepSeek Harness（DSH）插件，把 [CitroLabs/ego-lite](https://github.com/CitroLabs/ego-lite) 接入 DSH：由 Agent 通过结构化的 `ego_*` 工具驱动受管 Chromium，并在 DSH 侧提供一个**实时浏览器观察窗**。

它解决的不只是“让 Agent 能打开网页”，还解决了浏览器自动化的黑盒问题：

- 实时查看 Agent 当前正在操作的页面、标签页、标题和 URL；
- 在观察窗中直接点击、输入、滚动、拖拽，必要时接管 Agent；
- 遇到登录、验证码、2FA 或复杂交互时，人工处理后再交还 Agent；
- Agent 操作 DSH 自身页面时也能被观察和接管（self-observation）。

## 核心能力

### 1. 结构化浏览器工具

工具统一以 `ego_` 开头，按职责拆分。README 工具清单标称 35 个（见下表），但更新说明还列有 `ego_verify`、`ego_replay`，文档数量口径未完全同步；实际可用工具以安装版本和 `ego_help` 为准。

| 类别 | 工具 |
|---|---|
| 任务空间 | `ego_space_open`、`ego_space_close`、`ego_status` |
| 页面读取 | `ego_snapshot`（语义树）、`ego_page_info`、`ego_read_element` |
| 标签管理 | `ego_tabs`：`list` / `switch` / `open` / `close` |
| 导航与等待 | `ego_navigate`、`ego_wait`、`ego_wait_for_selector`、`ego_wait_for_url`、`ego_wait_for_response` |
| 页面交互 | `ego_click`、`ego_fill`、`ego_hover`、`ego_drag`、`ego_select`、`ego_check`、`ego_key`、`ego_scroll` |
| 执行与调试 | `ego_js`、`ego_cdp`、`ego_cli`、`ego_script` |
| 输出 | `ego_screenshot`、`ego_download`、`ego_upload` |
| 登录与人机协作 | `ego_auth_flush`、`ego_login_import`、`ego_captcha`、`ego_dialog`、`ego_wait_for_human` |
| 辅助工具 | `ego_help`、`ego_doctor`、`ego_http` |

补充：

- `ego_snapshot` 支持语义树裁剪、字符数限制和基于 `snapshotId` 的续读，避免大型页面一次性塞满上下文；
- `ego_verify` 用于动作后的结构化断言（`satisfied` / `unsatisfied` / `unknown`，`unknown` 不会被当作成功）；
- `ego_script` 适合把“触发动作 + 等待响应”放在同一次调用中，减少跨调用事件丢失；
- `ego_script` 的 `page` 是受限门面，不是完整 Playwright API，点击和填充应使用 `ego_*` 工具或其支持的方法。

### 2. 实时观察窗与人工接管

观察窗优先接入 DSH 原生右侧边栏；没有原生侧边栏时，可选回退到 `dsh-better-sidebar`。两者都没有时，Agent 仍可使用工具，但不会显示侧栏面板。

观察窗提供：

- 当前页面实时画面；
- 标签页切换与关闭；
- 历史抽屉，回看访问轨迹；
- 鼠标点击、拖动、滚轮和键盘输入回传真实浏览器；
- 中文 IME、粘贴、Tab、Enter、方向键和 Ctrl/Cmd 快捷键；
- “弹出窗口”，把无头浏览器切换为同一 Profile 的有头窗口；
- 尺寸同步和 16:9、4:3、21:9、1:1、9:16 等尺寸预设。

画面后端支持：

- `cdp`：通过 CDP `Page.startScreencast` 推送 JPEG，默认后端；
- `ffmpeg`：将真实窗口采集并编码为 H.264 fragmented MP4；
- `auto`：默认选择 CDP，不会因为自动模式而下载 FFmpeg。

也可以通过 `disableFrameRelay` 完全关闭画面回传；关闭后浏览器工具仍然可用，只是不启动观察窗画面链路。

### 3. 登录态导入

`ego_login_import` 支持把日常 Chrome / Edge / Brave 的登录 Cookie 按域名导入 Agent 浏览器。

推荐使用 Chrome 扩展桥接方式：

1. 在 Agent 浏览器面板点击“连接 Chrome 登录态”，获取 6 位配对码；
2. 在 `chrome://extensions` 开启开发者模式，加载 npm 包或 Release 中的 `extension/`；
3. 在扩展弹窗输入配对码并 Pair；
4. 之后点击“复用 Chrome 登录态”，扩展会通过本地桥接导出当前网站 Cookie。

该方式不复制 Profile、不关闭 Chrome、不做离线解密。Cookie 不会出现在日志或工具输出中，导入是一次性快照，配合持久化 Profile 可跨重启保留。

旧的 Profile 复制方式仅适用于浏览器已关闭的场景。Chrome / Edge 127+ 的 App-Bound Encryption（ABE）会导致复制路径读取到 0 条 Cookie，应改用扩展桥接。

### 4. 可靠性与运维能力

- worker 单实例守卫，避免重复启动；
- 冷启动自动重试，浏览器崩溃后可自动恢复；
- 常驻执行器可复用 `ego-browser --serve` 进程，降低连续调用延迟；
- 空闲回收与会话级任务空间隔离；
- `ego_doctor` 进行环境、浏览器和运行时体检；
- `ego_captcha` 检测人机验证；
- `ego_wait_for_human` 阻塞等待登录、验证码或 2FA；
- `ego_auth_flush` 将运行期登录态落盘；
- `ego_download` 捕获下载；
- 支持轨迹记录与 `ego_replay` 回放。

## 安装与快速使用

前置条件：

- DSH `>= 0.1.2-rc.1`；
- Node.js `>= 22`；
- Chrome、Chromium、Brave 或 Edge；
- 需要观察窗时，应使用带图形界面的 DSH Web；headless 环境仍可正常使用 `ego_*` 工具。

安装：

```sh
dsh plugin --profile desktop add dsh-ego-browser@0.15.3
```

也可以在桌面端通过“插件 → 添加插件”安装，或指定 Git 仓库 / tarball：

```sh
dsh plugin --profile <profile> add dsh-ego-browser
dsh plugin --profile <profile> list
dsh plugin --profile <profile> add dsh-ego-browser@latest
```

安装后，在 DSH 会话中直接提出浏览器任务，例如：

> 打开 https://example.com，截图并告诉我页面标题。

Agent 第一次调用 `ego_*` 时，右侧的“Agent 浏览器”标签会自动打开。若观察窗没有出现，可先调用 `ego_doctor`。

## 主要配置

常用设置包括：

- `captureBackend=auto|cdp|ffmpeg`：观察窗画面后端；
- `toolProfile=full|lite`：完整工具集或精简工具集；
- `sessionScopedSpaces`：默认每个 DSH 会话使用独立任务空间，避免会话互相抢标签；
- `isolateSpaces`：任务空间沙盒隔离；
- `idleTimeoutMin`：浏览器空闲回收时间；
- `disableFrameRelay`：禁用画面回传；
- `chromePath`、`chromeArgs`：浏览器路径与参数；
- `egoBin`：自定义运行时脚本；
- `useMockKeychain`：macOS Cookie 落盘修复开关，开启后需冷启动浏览器。

默认使用插件内置的 `runtime/ego-linux`，无需另装 ego-lite。`egoBin` 是由 Node 执行的 `.mjs` 脚本，不是 Chrome 或 ego-lite 的 `.exe`；如果接入官方 ego-lite，需要额外编写 Node 桥接脚本。

## 平台与兼容性

| 组件 | 要求 / 说明 |
|---|---|
| DSH | `>= 0.1.2-rc.1`；已覆盖多个 0.1.x、0.2.x 版本路径 |
| dsh-better-sidebar | 可选，建议 `>= 0.17.1`；低于 `0.12.2` 时外部链接拦截能力不可用 |
| Node.js | `>= 22` |
| macOS | 支持自动探测常见 `.app` 内 Chrome / Chromium / Edge / Brave |
| Windows | 插件层支持，但内置 ego runtime 属社区移植，复杂流程稳定性弱于 macOS |
| Linux | 支持无头、root、Docker；必要时使用自带 `--no-sandbox` wrapper |
| Termux / Android | 有社区实测记录，但属于特定环境适配 |

## 已知限制与注意事项

- Windows 底层浏览器 runtime 仍是社区移植，强杀或崩溃后可能需要清理 Profile；
- Chrome / Edge 127+ 不适合通过 Profile 复制方式导入 Cookie，应使用扩展桥接；
- macOS 新版本可能遇到 Chrome Keychain 导致 Cookie 不落盘，可开启 `useMockKeychain`，但会降低静态加密强度；
- Cookie 落盘可能延迟约 60 秒，不能在 flush 后立即用磁盘行数判断结果；
- 登录态是按任务空间隔离的，应在正确的 space 内登录；强杀 DSH 后运行期 Cookie 可能丢失；
- Linux 的语义快照由 CDP `DOMSnapshot` 重建，复杂 iframe / canvas 场景可能降级；
- macOS 使用 FFmpeg 采集需要“屏幕录制”权限；Wayland 下缺少 Portal/PipeWire 输入时建议切回 CDP；
- FFmpeg 不随插件安装，只有主动启用 FFmpeg 后端时才从 GitHub 或配置的镜像下载，并校验固定 SHA-256；
- `manifest permissions` 为空；README 声称工具文件读写限定在自管空间和工作区，但这不等于无需评估其浏览器、脚本执行和登录态访问能力；
- 项目声明插件自身无遥测、无外部 API 调用，可选 FFmpeg 安装器会联网下载；这不包含 Agent 浏览网页及网页本身产生的网络请求。

以上为仓库 README 整理，未在本机安装或验证运行行为。README 部分旧段落与更新说明存在差异：例如悬浮球入口已被新版移除，登录态能否持久化取决于 Profile、任务空间隔离、落盘方式和平台，不应理解为必然保留或必然丢失。

## 与 `dsh-browser` 的区别

本目录中的 `dsh-browser` 是“控制用户当前真实 Chrome 标签页”的 Chrome MV3 扩展 + DSH 桥接方案；`dsh-ego-browser` 则使用受管 Chromium / ego-lite runtime，并重点提供：

- 35 个结构化浏览器工具；
- 实时画面推流；
- 观察窗直接操控；
- 任务空间和 Profile 管理；
- 验证码、人机协作、下载、登录态导入和诊断能力。

简单理解：`dsh-browser` 更偏向接管用户已有 Chrome；`dsh-ego-browser` 更偏向为 Agent 提供独立、可观察、可接管的浏览器执行环境。

## 适用场景

- 需要真实登录态的文献、数据和网页信息抓取；
- 复杂表单填写、登录、验证码和 2FA；
- QA、冒烟测试和网页流程回放；
- 下载 PDF、文件或页面资源；
- 观察 Agent 操作 DSH 或其他 Web 应用，并在关键步骤人工接管。

## 开发

源码主要位于 `src/`，构建产物位于 `lib/` 和 `bin/`。核心命令：

```sh
pnpm typecheck
pnpm test
pnpm run build
```

新增工具应修改 `src/`，同步补充 `ego_help` 索引，然后运行类型检查、单元测试和构建；不要直接修改 `lib/` 或 `bin/` 构建产物。

