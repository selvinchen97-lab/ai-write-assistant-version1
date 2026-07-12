# Implementation Plan: AI Text Polisher

## Technical Context

- Application type: pure frontend single-page application.
- Runtime UI stack: React 19.
- Language: TypeScript with strict mode enabled.
- Build tool: Vite.
- Styling: Tailwind CSS v4 only.
- AI provider: DeepSeek.
- AI model: `deepseek-chat`.
- State management: React `useState` only.
- Routing: none.
- Business source directories: `src/components/`, `src/api/`, `src/config/`, `src/types/`.

No CSS framework, CSS Modules, styled-components, router, Redux, Zustand, Jotai, login, CMS, collaboration, persistence, or multi-page navigation will be introduced.

## Constitution Compliance

This plan follows the AI Text Polisher constitution v1.0.0:

- The product remains a single workflow: paste text, choose scenario, polish, view result, copy result.
- React 19, TypeScript strict mode, Vite, and Tailwind CSS v4 are fixed.
- UI code uses Tailwind utility classes and does not add another styling layer.
- All API calls go through `src/api/`.
- All six scenario prompts live in `src/config/`.
- UI components do not call `fetch` directly and do not contain prompt templates.
- Business code is limited to `src/components/`, `src/api/`, `src/config/`, and `src/types/`.
- The DeepSeek API key is read from `VITE_DEEPSEEK_API_KEY`; no key is hard-coded.

## Architecture

The app uses a shallow, explicit component tree:

```text
App
├── ScenarioSelector
├── TextPanel       # input panel
├── TextPanel       # output panel
├── PrimaryAction
├── FeedbackMessage
└── CopyButton
```

`App` owns the small amount of application state:

- `inputText`
- `selectedScenarioId`
- `resultText`
- `requestStatus`
- `errorMessage`
- `copyStatus`

Components are presentational and event-driven. They receive values and callbacks from `App`; they do not fetch, parse API responses, or build prompts.

## File Structure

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
├── main.tsx
└── index.css
```

`App.tsx`, `main.tsx`, and `index.css` are required app entry files and are not treated as business subdirectories. New business logic must fit one of the four constitution-approved directories.

## Component Design

### `ScenarioSelector`

Purpose: render the six fixed polishing scenarios and allow selecting exactly one active scenario.

Inputs:

- `scenarios`
- `selectedScenarioId`
- `onSelect`
- `disabled`

Rules:

- Reads scenario display data passed from `App`.
- Does not contain prompt text.
- Shows an active state for the selected scenario.

### `TextPanel`

Purpose: render either editable input or read-only output using the same panel pattern.

Inputs:

- `title`
- `value`
- `placeholder`
- `mode`: `input` or `output`
- `maxLength`
- `onChange`

Rules:

- The input mode enforces and displays the 3000 character limit.
- The output mode is read-only.
- The same UI pattern is reused for both sides, satisfying the two-use component extraction rule.

### `PrimaryAction`

Purpose: render the main "润色" button.

Inputs:

- `isLoading`
- `disabled`
- `onClick`

Rules:

- Shows "润色中..." while loading.
- Prevents duplicate requests through the disabled state.

### `FeedbackMessage`

Purpose: render validation, loading, success, or error feedback in a user-friendly style.

Inputs:

- `type`
- `message`

Rules:

- Never displays raw exception objects, stack traces, or provider internals.

### `CopyButton`

Purpose: copy the polished result to the clipboard.

Inputs:

- `text`
- `disabled`
- `onCopied`
- `onCopyError`

Rules:

- Disabled when there is no result text.
- Copies the complete result.
- Reports success or friendly failure feedback.

## Type Design

`src/types/index.ts` will define the shared app types:

```ts
export type ScenarioId =
  | "academic"
  | "businessEmail"
  | "socialMedia"
  | "technicalDocs"
  | "creativeWriting"
  | "translationOptimization";

export type RequestStatus = "idle" | "loading" | "success" | "error";

export interface PolishScenario {
  id: ScenarioId;
  label: string;
  description: string;
  systemPrompt: string;
}

export interface PolishRequest {
  text: string;
  scenario: PolishScenario;
}

export interface PolishResponse {
  text: string;
}
```

No `any` is permitted. Unknown external data from DeepSeek will be typed as `unknown` first, then narrowed by response validation helpers inside `src/api/deepseek.ts`.

## Scenario Prompt Configuration

`src/config/scenarios.ts` will export exactly six scenario definitions:

- `academic`
- `businessEmail`
- `socialMedia`
- `technicalDocs`
- `creativeWriting`
- `translationOptimization`

Each definition includes display label, short UI description, and `systemPrompt`. The prompt templates are not duplicated in components.

Prompt requirements:

- Academic: formal academic tone, remove colloquial expressions, preserve meaning.
- Business email: professional tone, clear structure, greeting, polite closing.
- Social media: relaxed and lively, emoji allowed, 280 visible characters maximum.
- Technical docs: precise terminology, passive voice where suitable, numbered steps, preserve code formatting.
- Creative writing: literary expression using metaphor, parallelism, or personification.
- Translation optimization: Chinese input to idiomatic English; English input to fluent Chinese; avoid literal translation.

## AI Application Configuration

### DeepSeek Request

All model calls are implemented in `src/api/deepseek.ts`.

Endpoint used by frontend code:

```text
/api/chat/completions
```

Vite proxy maps this to:

```text
https://api.deepseek.com/chat/completions
```

Model:

```text
deepseek-chat
```

Request shape:

```json
{
  "model": "deepseek-chat",
  "messages": [
    {
      "role": "system",
      "content": "<scenario system prompt>"
    },
    {
      "role": "user",
      "content": "<user input text>"
    }
  ],
  "temperature": 0.7,
  "stream": false
}
```

Default generation configuration:

- `temperature`: `0.7`
- `stream`: `false`
- No custom model selector.
- No provider fallback.

Rationale:

- `deepseek-chat` is fixed by constitution.
- Non-streaming response keeps the UI and state model simple.
- `temperature: 0.7` balances rewrite quality with predictable style adherence.

### API Key Configuration

Environment variable:

```text
VITE_DEEPSEEK_API_KEY
```

Usage rule:

- Read only inside `src/api/deepseek.ts`.
- Never hard-code the API key.
- Never expose a real key in committed files.

Development `.env` example:

```text
VITE_DEEPSEEK_API_KEY=replace_with_your_deepseek_api_key
```

### Vite Proxy Configuration

`vite.config.ts` must configure development proxy:

```ts
server: {
  proxy: {
    "/api": {
      target: "https://api.deepseek.com",
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ""),
    },
  },
}
```

This satisfies the constitution requirement that `/api/*` forwards to `https://api.deepseek.com/*` during development.

## Validation and Error Handling

Validation before API submission:

- Trimmed input must not be empty.
- Input must not exceed 3000 characters.
- One scenario must always be selected.

Loading behavior:

- Set `requestStatus` to `loading`.
- Disable the polish button.
- Show "润色中...".
- Preserve the current input and selected scenario.

Success behavior:

- Store polished text in `resultText`.
- Clear previous error message.
- Set `requestStatus` to `success`.

Failure behavior:

- Preserve input and selected scenario.
- Keep previous result only if it exists; do not replace it with raw error data.
- Show friendly text such as "润色失败，请稍后重试。"
- Set `requestStatus` to `error`.

## Implementation Steps

1. Scaffold the Vite React TypeScript project if package files do not already exist.
2. Enable TypeScript strict mode.
3. Install and configure Tailwind CSS v4 for Vite.
4. Configure Vite proxy for `/api/*` to DeepSeek.
5. Create `src/types/index.ts` with shared strict types.
6. Create `src/config/scenarios.ts` with the six prompt presets.
7. Create `src/api/deepseek.ts` with `polishText(request: PolishRequest): Promise<PolishResponse>`.
8. Create reusable UI components in `src/components/`.
9. Compose the single-page workflow in `src/App.tsx`.
10. Add validation for empty input and 3000 character limit.
11. Add loading, error, success, and copy feedback states.
12. Run typecheck and production build.

## Quality Gates

- `tsconfig` strict mode is enabled.
- No source file contains `any`.
- Components do not call `fetch`.
- Prompt templates exist only in `src/config/scenarios.ts`.
- API calls exist only in `src/api/deepseek.ts`.
- No router dependency is installed.
- No external state management dependency is installed.
- No CSS framework, CSS Modules, or styled-components are used.
- The app builds successfully with Vite.
- Empty input, over-limit input, API failure, loading state, and copy behavior can be manually verified.

## Risks and Mitigations

- Browser-exposed API key risk: Vite `VITE_*` variables are available to frontend code. This is acceptable for the current pure frontend prototype because constitution explicitly requires `VITE_DEEPSEEK_API_KEY`, but production deployment should revisit whether a backend proxy is needed before exposing real billing credentials.
- DeepSeek response shape changes: parse response as `unknown`, validate required fields, and show friendly failure if the expected text is missing.
- Prompt drift: keep prompts centralized in `src/config/scenarios.ts` so style changes are reviewed independently from UI code.
- UI complexity creep: reject router, account, CMS, document history, and collaboration requests unless the constitution is amended first.
