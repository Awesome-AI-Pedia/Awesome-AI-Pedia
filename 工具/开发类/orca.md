# Orca：把编码 Agent、Git 工作区和任务放在一个界面里

[GitHub 仓库](https://github.com/stablyai/orca) 


**Orca 是面向编码 Agent 的开发工作台，不是一个新的模型。** 你可以继续用自己的 Claude Code、Codex、DeepSeek Harness 或其他 CLI Agent，把任务、终端、浏览器和 Git diff 放在同一个界面里。桌面端支持 macOS、Windows、Linux；iOS 和 Android 应用可配对查看进度、接收提醒和回复 Agent。

支持一个电脑同时使用多个codex账号

## 核心能力

| 能力 | 适合怎么用 |
| --- | --- |
| 对话界面与终端 | 用原生聊天界面操作已集成的 Agent，也可以在终端运行其他 CLI。能在终端运行，不代表支持同等程度的原生聊天集成。 |
| 并行工作区 | 用 Git worktree 给不同任务分配独立工作目录。例如让一个 Agent 修 bug，另一个补文档，完成后分别审阅 diff。Worktree 隔离的是工作目录，不是文件系统权限。 |
| 多 Agent 协作 | 协调 Agent 可以拆分任务、启动独立工作区中的 Worker，再汇总结果。适合边界清楚、能独立验证的子任务。 |
| 在任务与代码之间切换 | 从 GitHub 或 Linear 的议题开始工作，在 Orca 里查看 diff、逐行批注，把失败检查或 PR 审查意见交回 Agent 处理。 |
| 浏览器设计模式 | 在内置浏览器点选页面元素，把 HTML、样式和选择器交给 Agent，省去描述「页面上哪个按钮要改」的来回沟通。 |
| 远程执行与移动接管 | 可用 Remote Orca Server、SSH 主机或工作区云 VM。让任务在独立运行的远端执行，笔记本休眠后任务仍可继续；手机可用于查看和回复。 |
| Bots 与自动化 | 可从 Slack、Linear 或 GitHub 交办任务，也可按计划或事件触发。Bots 使用你自己的 Claude Code 或 Codex；可以在 Orca 查看工作过程并接管。 |

## 快速上手

1. 从[官网](https://orca.dev/download)安装桌面端。macOS 也可以用 Homebrew：

   ```bash
   brew install --cask stablyai/orca/orca
   ```

   不要省略 `stablyai/orca/`：裸 `orca` 是另一个同名软件包。


## 什么时候值得用

如果你经常在多个仓库、分支或 Agent 会话间切换，或者需要把「接任务 → 改代码 → 看 diff → 处理 PR 反馈」放在同一个窗口，Orca 能减少手动切换。只在单个仓库偶尔用一个 Agent 时，现有编辑器加终端通常就够了。

首次试用建议从本地、单 Agent 开始，先把改动、测试和审查跑通，再按需启用远程、Bots 或定时任务。团队接入前，先核对 Bot 的仓库和渠道权限、凭证存放位置，以及谁能触发任务；见[官方安全说明](https://orca.dev/docs/bots/security)。
