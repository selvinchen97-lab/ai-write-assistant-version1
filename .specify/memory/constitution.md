# AI Text Polisher Constitution

## Core Principles

### I. 单一产品边界
AI Text Polisher 是一个纯前端文本润色工具：用户粘贴一段文字，选择一个润色场景，系统调用 DeepSeek 返回润色后的结果。项目只服务这一条主流程。

本项目不做 CMS，不做协作平台，不做账号体系，不做注册登录，不处理敏感数据，不扩展成多页面业务系统。任何新需求如果不能直接服务“输入文本 -> 选择场景 -> 返回润色结果”这一流程，必须默认拒绝或另建项目讨论。

### II. 固定技术栈
项目技术栈固定为 React 19、TypeScript 严格模式、Vite 和 Tailwind CSS v4。AI 不得自行替换框架、构建工具、样式方案或语言配置。

禁止引入任何 CSS 框架，包括但不限于 MUI、Ant Design、Chakra UI。禁止使用 CSS Modules、styled-components 或其他 CSS-in-JS 方案。Tailwind 原子类已经覆盖本项目全部样式需求，额外样式层会增加打包体积、制造风格分裂，并提高维护成本。

### III. 简单架构优先
项目只有一个页面，不允许引入 router。状态管理使用 React 内置的 useState，不允许引入 Redux、Zustand、Jotai 或同类状态管理库。

项目结构只使用 `src/components/`、`src/api/`、`src/config/`、`src/types/`。除 Vite、React、TypeScript 和 Tailwind 必需文件外，不应额外创建新的业务目录。新增目录必须先证明现有四类目录无法表达该职责。

### IV. 组件与代码复用
同一个 UI 模式只要出现两次以上，必须抽成组件。组件应保持单一职责，命名清晰，输入输出可通过 TypeScript 类型理解。

一个组件一个文件，不允许一个文件里 export 多个组件。组件文件不得直接发起网络请求，也不得包含场景 prompt 模板。UI 组件只负责展示、交互和调用上层传入的行为。

### V. 配置、接口与 UI 分离
所有 API 调用必须统一放在 `src/api/` 目录，组件里不允许直接 `fetch`。DeepSeek 请求、错误处理、响应解析和 API 相关类型边界应集中维护。

6 个润色场景的 prompt 模板必须统一放在 `src/config/`。场景 prompt 配置和 UI 组件必须完全分开，修改 prompt、场景文案或模型参数时，不应改动 UI 组件代码。

## Technical Constraints

- React 版本使用 React 19。
- TypeScript 必须启用严格模式。
- 代码中不允许出现 `any`；需要表达未知数据时使用 `unknown` 并在边界处收窄类型。
- 构建工具固定使用 Vite。
- 样式固定使用 Tailwind CSS v4。
- 禁止引入 MUI、Ant Design、Chakra UI 或任何其他 CSS 框架。
- 禁止使用 CSS Modules、styled-components 或其他 CSS-in-JS 方案。
- 禁止引入 router；项目保持单页应用。
- 禁止引入 Redux、Zustand、Jotai 或同类外部状态管理库。
- 业务源码目录限定为 `src/components/`、`src/api/`、`src/config/`、`src/types/`。

## AI Interface

- DeepSeek 模型固定使用 `deepseek-chat`。
- 开发环境必须使用 Vite proxy 解决 CORS：`/api/*` 转发到 `https://api.deepseek.com/*`。
- API Key 必须从环境变量 `VITE_DEEPSEEK_API_KEY` 读取。
- API Key 不允许硬编码进源码、配置文件、测试数据或文档示例中的真实值。
- 组件不得直接读取 `VITE_DEEPSEEK_API_KEY`；密钥读取和请求组装必须集中在 `src/api/` 内。

## Development Workflow

实现任何功能前，先确认它是否符合单一产品边界。若需求会把项目推向 CMS、协作平台、账号系统、多页面应用或敏感数据处理，应先收敛需求，而不是扩展架构。

开发时优先使用最小可维护实现。重复 UI 模式出现第二次时抽组件；重复 API 或 prompt 逻辑出现第一次就集中到对应目录。代码评审必须检查技术栈、目录结构、`any`、组件边界、API 边界和 prompt 配置位置。

所有新增代码必须保持配置、接口和 UI 分离。改 prompt 不应触碰组件，改 API 不应散落到组件，改 UI 不应修改 DeepSeek 请求逻辑。

## Governance

本 constitution 是 AI Text Polisher 的最高项目约束。后续 spec、plan、tasks 和 implementation 都必须服从这里定义的产品边界、技术栈、目录结构和质量要求。

修改 constitution 必须说明原因、影响范围和迁移方式。任何放宽技术栈、引入路由、引入状态管理库、增加业务目录、绕过 `src/api/` 或把 prompt 写进组件的变更，都必须先更新 constitution，并在计划阶段明确风险和收益。

本版本作为项目初始治理基线，从 2026-07-12 起生效。

**Version**: 1.0.0 | **Ratified**: 2026-07-12 | **Last Amended**: 2026-07-12
