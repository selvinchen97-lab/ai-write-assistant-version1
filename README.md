# AI Text Polisher

AI Text Polisher 是一个纯前端 AI 文本润色工具。用户粘贴一段原始文本，选择一个场景预设，点击“润色”，应用调用 DeepSeek 返回改写后的结果，并支持一键复制。

项目只做这一条主流程：输入文本、选择场景、AI 润色、复制结果。不包含登录、注册、CMS、协作、多页面路由或敏感数据处理。

## Features

- 左侧输入原始文本，右侧展示润色结果
- 顶部 6 个固定场景预设：
  - 学术润色
  - 商务邮件
  - 社交媒体
  - 技术文档
  - 创意写作
  - 翻译优化
- 单次润色文本上限 3000 字
- 请求中显示“润色中...”
- API 失败时展示友好错误提示
- 一键复制润色结果

## Tech Stack

- React 19
- TypeScript strict mode
- Vite
- Tailwind CSS v4
- DeepSeek `deepseek-chat`

项目不使用 router、Redux、Zustand、Jotai、MUI、Ant Design、Chakra UI、CSS Modules 或 styled-components。

## Getting Started

安装依赖：

```bash
npm install
```

创建本地环境变量文件：

```bash
cp .env.example .env.local
```

在 `.env.local` 中填入 DeepSeek API Key：

```bash
VITE_DEEPSEEK_API_KEY=your_deepseek_api_key
```

启动开发服务：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

预览生产构建：

```bash
npm run preview
```

## DeepSeek Configuration

前端调用的接口路径：

```text
/api/chat/completions
```

开发环境通过 Vite proxy 转发到：

```text
https://api.deepseek.com/chat/completions
```

模型固定为：

```text
deepseek-chat
```

默认请求配置：

```json
{
  "model": "deepseek-chat",
  "temperature": 0.7,
  "stream": false
}
```

API Key 只从 `VITE_DEEPSEEK_API_KEY` 读取，不应硬编码到源码中。`.env.local` 已被 `.gitignore` 排除，不会提交到仓库。

## Project Structure

```text
src/
├── api/
│   └── deepseek.ts
├── components/
│   ├── CopyButton.tsx
│   ├── FeedbackMessage.tsx
│   ├── PrimaryAction.tsx
│   ├── ScenarioSelector.tsx
│   └── TextPanel.tsx
├── config/
│   └── scenarios.ts
├── types/
│   └── index.ts
├── App.tsx
├── index.css
└── main.tsx
```

核心约束：

- API 调用只放在 `src/api/`
- 场景 prompt 只放在 `src/config/`
- UI 组件不直接 `fetch`
- 组件不保存 DeepSeek API Key
- 业务代码保持在 `src/components/`、`src/api/`、`src/config/`、`src/types/`

## Spec Kit Artifacts

本项目使用 Spec Kit 管理需求、方案和任务：

- Constitution: `.specify/memory/constitution.md`
- Feature spec: `specs/ai-text-polisher/spec.md`
- Implementation plan: `specs/ai-text-polisher/plan.md`
- Tasks: `specs/ai-text-polisher/tasks.md`

## Security Notes

当前实现是纯前端应用。Vite 的 `VITE_*` 环境变量会被打包到前端代码中，因此生产环境使用真实付费 API Key 前，应评估是否需要后端代理来保护密钥。
