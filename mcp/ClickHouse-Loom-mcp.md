# ClickHouse Loom mcp

> 自托管的团队共享记忆、代码索引和文档搜索 MCP 服务器

## 1. 介绍

- [ClickHouse Loom](https://github.com/ClickHouse/loom) 是开源（Apache-2.0）、自托管的 MCP 服务器。
- 团队里的编程 Agent（Claude Code、Codex、Cursor、Gemini CLI 或任何 MCP 客户端）共享同一份记忆、代码索引和文档搜索。
- 与代码关联的经验（lesson）会在这段代码发生变化时被标记，Agent 不会继续照着过时的笔记去改代码。
- 数据存放在 ClickHouse 中。默认安装不需要 API Key，使用本地 embedding 模型即可运行。

## 2. 安装

需要能运行 `docker` 的终端（Docker Desktop 或 Docker Engine）：

```bash
curl -fsSL https://github.com/ClickHouse/loom/releases/latest/download/install.sh -o loom-install.sh && sh loom-install.sh && rm loom-install.sh
```

安装脚本会启动 Loom 和 ClickHouse，并打印 Dashboard 地址。在终端中运行时，它还会询问是否连接 Claude Code、Codex 和 VS Code。

## 3. 在 Cursor 中配置

本机安装后，在 Cursor 的 MCP 配置中添加：

```js
{
  "mcpServers": {
    "loom": {
      "url": "http://localhost:7777/mcp?toolset=coding"
    }
  }
}
```

## 4. 参考

- 源码：https://github.com/ClickHouse/loom
- 文档：https://loom.clickhouse.com/docs
- MCP 客户端配置：https://loom.clickhouse.com/docs/features/integrations/mcp-clients
