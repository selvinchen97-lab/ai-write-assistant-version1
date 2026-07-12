# Tasks: AI Text Polisher

## Phase 1: Setup

- [x] T001 Scaffold the Vite React TypeScript app in `package.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, and `src/index.css`; use React 19, Vite, and TypeScript only, with no router or external state library.
- [x] T002 Configure strict TypeScript in `tsconfig.json` and `tsconfig.app.json`; ensure `strict: true`, no implicit `any`, JSX set for React, and source inclusion limited to app TypeScript files.
- [x] T003 Configure Tailwind CSS v4 in `package.json` and `src/index.css`; use Tailwind's Vite-compatible v4 setup and do not add CSS Modules, styled-components, or another CSS framework.
- [x] T004 Configure the production build script in `package.json`; ensure `npm run build` runs TypeScript checking and Vite build, for example `tsc -b && vite build`.
- [x] T005 Configure DeepSeek development proxy in `vite.config.ts`; set `/api` target to `https://api.deepseek.com`, `changeOrigin: true`, and `rewrite: (path) => path.replace(/^\/api/, "")`.
- [x] T006 Create `.env.example` with `VITE_DEEPSEEK_API_KEY=replace_with_your_deepseek_api_key`; do not create or commit a real `.env` key.
- [x] T007 Validate Phase 1 setup by running `npm run build` from the project root and fixing any scaffold/configuration errors.

## Phase 2: Foundation

- [x] T008 Create shared strict types in `src/types/index.ts`; include `ScenarioId`, `RequestStatus`, `FeedbackType`, `PolishScenario`, `PolishRequest`, and `PolishResponse` without using `any`.
- [x] T009 Create the six scenario prompt definitions in `src/config/scenarios.ts`; export exactly 学术润色, 商务邮件, 社交媒体, 技术文档, 创意写作, and 翻译优化 mappings with labels, descriptions, and `systemPrompt`.
- [x] T010 Ensure the 社交媒体 prompt in `src/config/scenarios.ts` explicitly allows emoji and requires output within 280 visible characters.
- [x] T011 Ensure the 技术文档 prompt in `src/config/scenarios.ts` explicitly requires precise terminology, suitable passive voice, numbered steps, and preserved code formatting.
- [x] T012 Ensure the 翻译优化 prompt in `src/config/scenarios.ts` explicitly maps Chinese input to idiomatic English and English input to fluent Chinese while avoiding literal translation.
- [x] T013 Implement DeepSeek response parsing helpers in `src/api/deepseek.ts`; parse provider responses as `unknown`, validate expected `choices[0].message.content`, and return a typed `PolishResponse`.
- [x] T014 Implement `polishText(request: PolishRequest): Promise<PolishResponse>` in `src/api/deepseek.ts`; call `/api/chat/completions`, use model `deepseek-chat`, `temperature: 0.7`, `stream: false`, and send system/user messages from the selected scenario and input text.
- [x] T015 Read `import.meta.env.VITE_DEEPSEEK_API_KEY` only inside `src/api/deepseek.ts`; attach it as `Authorization: Bearer <key>` and return a friendly typed error when missing.
- [x] T016 Validate Phase 2 foundation by running `npm run build` and fixing all type, import, and API-layer errors.

## Phase 3: Core Workflow UI

- [x] T017 Create `src/components/ScenarioSelector.tsx`; render exactly six selectable preset controls from `scenarios`, show the active scenario, support disabled loading state, and emit `onSelect`.
- [x] T018 Create `src/components/TextPanel.tsx`; support `mode: "input" | "output"`, title, placeholder, value, optional `onChange`, optional `maxLength`, read-only output mode, and visible character count for input.
- [x] T019 Create `src/components/PrimaryAction.tsx`; render the main "润色" action, show "润色中..." when loading, and honor disabled state to prevent duplicate submissions.
- [x] T020 Create `src/components/FeedbackMessage.tsx`; render user-friendly validation, loading, success, and error messages without exposing raw exceptions or stack traces.
- [x] T021 Create `src/components/CopyButton.tsx`; copy the full result text with `navigator.clipboard.writeText`, disable when result is empty, and call success/failure callbacks.
- [x] T022 Compose the main layout in `src/App.tsx`; place scenario presets at the top, input panel on the left, output panel on the right, polish button in the workflow, and copy action near the result.
- [x] T023 Manage app state in `src/App.tsx` using React `useState` only; include `inputText`, `selectedScenarioId`, `resultText`, `requestStatus`, `errorMessage`, and `copyStatus`.
- [x] T024 Validate Phase 3 UI by running `npm run build` and fixing all component, prop, and Tailwind class issues.

## Phase 4: User Story Behavior

- [x] T025 Implement pre-submit validation in `src/App.tsx`; block empty or whitespace-only input and show a friendly validation message before any API call.
- [x] T026 Implement the 3000 character request limit in `src/App.tsx` and `src/components/TextPanel.tsx`; block over-limit submission, show remaining/over-limit count, and preserve the user's input.
- [x] T027 Implement the polish request flow in `src/App.tsx`; call `polishText`, set loading state before the request, disable repeated submissions, and restore ready state after completion.
- [x] T028 Implement success handling in `src/App.tsx`; display returned polished text in the output panel, clear previous errors, and set success feedback.
- [x] T029 Implement failure handling in `src/App.tsx`; preserve input and selected scenario, keep any existing result unless replaced by success, and show "润色失败，请稍后重试。" or equivalent friendly text.
- [x] T030 Implement copy feedback in `src/App.tsx`; show visible success feedback after copy and friendly failure feedback if clipboard access fails.
- [x] T031 Verify each preset path manually in `src/App.tsx` integration by selecting all six scenarios and confirming the selected scenario object is passed into `polishText`.
- [x] T032 Validate Phase 4 behavior by running `npm run build` and fixing all workflow and type errors.

## Phase 5: Polish and Integration

- [x] T033 Refine responsive layout in `src/App.tsx` and component Tailwind classes; keep the core workflow visible on desktop and usable on narrow screens without adding a router or new business directories.
- [x] T034 Improve disabled, focus, hover, loading, and empty-result states across `src/components/ScenarioSelector.tsx`, `src/components/TextPanel.tsx`, `src/components/PrimaryAction.tsx`, and `src/components/CopyButton.tsx`.
- [x] T035 Verify no UI component directly imports or calls `fetch`; all network access must remain in `src/api/deepseek.ts`.
- [x] T036 Verify all prompt text lives in `src/config/scenarios.ts`; remove any prompt strings found in `src/components/` or `src/App.tsx`.
- [x] T037 Verify package dependencies in `package.json`; ensure no router, Redux, Zustand, Jotai, MUI, Ant Design, Chakra UI, CSS Modules tooling, or styled-components dependency is present.
- [x] T038 Run final production validation with `npm run build` and fix any remaining build, type, or bundling errors.

## Constraint Checks

- [x] C001 Confirm the app is a pure frontend text polishing tool and does not add CMS, collaboration, account, login, sensitive-data, or multi-page product scope.
- [x] C002 Confirm React 19 is used and no alternative UI framework is introduced.
- [x] C003 Confirm TypeScript strict mode is enabled and source code contains no `any`.
- [x] C004 Confirm Vite is the only build tool.
- [x] C005 Confirm Tailwind CSS v4 is the only styling system.
- [x] C006 Confirm no CSS framework such as MUI, Ant Design, or Chakra UI is installed or used.
- [x] C007 Confirm CSS Modules, styled-components, and other CSS-in-JS styling layers are not used.
- [x] C008 Confirm no router is installed or used because the app has one page.
- [x] C009 Confirm no Redux, Zustand, Jotai, or similar state management library is installed or used; state stays in React `useState`.
- [x] C010 Confirm business code is limited to `src/components/`, `src/api/`, `src/config/`, and `src/types/`, with API calls only in `src/api/` and prompt templates only in `src/config/`.
