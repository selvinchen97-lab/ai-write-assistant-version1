# Feature Specification: AI Text Polisher

## Overview

AI Text Polisher is a single-page AI writing assistant for polishing user-provided text. The user pastes raw text into the left editor, selects one of six scenario presets from the top control area, clicks the polish button, and sees the AI-rewritten result in the right output area. The user can then copy the polished result with one action.

The product scope is intentionally narrow: one text-in, scenario-selected, AI-polished text-out workflow. The application does not include accounts, login, CMS features, collaboration, document management, multi-page navigation, or sensitive data workflows.

## User Scenarios

### Scenario 1: Polish Academic Text

Given a user has pasted text into the input editor and selected "学术润色", when the user clicks "润色", then the application sends the text with the academic preset and displays a polished version using formal academic tone while preserving the original meaning.

### Scenario 2: Polish Business Email

Given a user has pasted text and selected "商务邮件", when the user clicks "润色", then the application displays a polished business email with professional tone, clear structure, a greeting, and a polite closing.

### Scenario 3: Polish Social Media Copy

Given a user has pasted text and selected "社交媒体", when the user clicks "润色", then the application displays a light, lively version that may include emoji and stays within 280 Chinese characters or equivalent visible text length.

### Scenario 4: Polish Technical Documentation

Given a user has pasted text and selected "技术文档", when the user clicks "润色", then the application displays a precise technical rewrite using accurate terminology, passive voice where appropriate, numbered steps, and preserved code formatting.

### Scenario 5: Polish Creative Writing

Given a user has pasted text and selected "创意写作", when the user clicks "润色", then the application displays a more literary version using rhetorical devices such as metaphor, parallelism, or personification while preserving the core intent.

### Scenario 6: Optimize Translation

Given a user has pasted Chinese or English text and selected "翻译优化", when the user clicks "润色", then the application outputs idiomatic English for Chinese input or fluent Chinese for English input, avoiding word-by-word literal translation.

### Scenario 7: Copy Polished Result

Given a polished result is visible, when the user clicks the copy action, then the full polished result is copied to the clipboard and the user receives a clear success indication.

### Scenario 8: Handle Loading and Errors

Given a polish request is in progress, when the user views the interface, then the application shows a friendly loading state such as "润色中..." and prevents duplicate polish submissions until the current request completes.

Given the AI request fails, when the application returns to the ready state, then the user sees a friendly error message that explains polishing failed and can retry without losing the original input text.

## Functional Requirements

- FR-001: The application MUST provide a single-page interface with a left input text area and a right output area visible in the main workflow.
- FR-002: The application MUST provide exactly six scenario presets at the top of the workflow: 学术润色, 商务邮件, 社交媒体, 技术文档, 创意写作, 翻译优化.
- FR-003: The application MUST allow the user to select exactly one active scenario preset before polishing.
- FR-004: The application MUST provide a primary "润色" action that starts polishing for the current input and selected scenario.
- FR-005: The application MUST reject empty or whitespace-only input before sending an AI request and show a friendly validation message.
- FR-006: The application MUST enforce a maximum input length of 3000 characters for a single polishing request.
- FR-007: The application MUST prevent sending a polish request when the input exceeds 3000 characters and show a friendly validation message.
- FR-008: During an active polishing request, the application MUST display a loading indication such as "润色中...".
- FR-009: During an active polishing request, the application MUST prevent duplicate submissions from repeated clicks on the polish action.
- FR-010: On successful polishing, the application MUST display the returned polished text in the right output area.
- FR-011: On AI or network failure, the application MUST show a friendly error message instead of exposing raw exception text or stack traces.
- FR-012: On AI or network failure, the application MUST preserve the user's original input and selected scenario.
- FR-013: The application MUST provide a copy action for the polished result.
- FR-014: The copy action MUST copy the complete polished result to the clipboard when a result exists.
- FR-015: The copy action MUST provide visible feedback after a successful copy.
- FR-016: The copy action MUST be unavailable or clearly disabled when there is no polished result to copy.
- FR-017: The 学术润色 preset MUST instruct the AI to use formal academic tone, remove colloquial expression, and preserve meaning.
- FR-018: The 商务邮件 preset MUST instruct the AI to use professional business tone, clear structure, a greeting, and a polite closing.
- FR-019: The 社交媒体 preset MUST instruct the AI to use a relaxed, lively tone, allow some emoji, and keep output within 280 visible characters.
- FR-020: The 技术文档 preset MUST instruct the AI to use precise terminology, passive voice where suitable, numbered steps, and preserve code formatting.
- FR-021: The 创意写作 preset MUST instruct the AI to use literary expression and rhetorical devices such as metaphor, parallelism, or personification.
- FR-022: The 翻译优化 preset MUST instruct the AI to output idiomatic English for Chinese input or fluent Chinese for English input, avoiding literal word-by-word translation.
- FR-023: The application MUST keep scenario prompt configuration separate from UI components so prompt changes do not require UI code changes.
- FR-024: The application MUST route all AI API calls through a centralized API layer rather than calling the network directly from UI components.
- FR-025: The application MUST use the DeepSeek model `deepseek-chat`.
- FR-026: The application MUST read the DeepSeek API key from `VITE_DEEPSEEK_API_KEY` and MUST NOT hard-code the key in source code.

## Non-Functional Requirements

- NFR-001: The application MUST remain a pure frontend single-page application.
- NFR-002: The application MUST NOT require registration, login, user profiles, or account management.
- NFR-003: The application MUST NOT include CMS, collaboration, document storage, or multi-user editing features.
- NFR-004: The application MUST NOT intentionally collect or process sensitive data beyond the user's transient pasted text for polishing.
- NFR-005: The interface SHOULD keep the main workflow immediately visible: preset selection, input, output, polish action, loading/error feedback, and copy action.
- NFR-006: Error and validation messages MUST be understandable to non-technical users.

## Data and State

- Input text: user-provided raw text, limited to 3000 characters per polish request.
- Selected scenario: one of the six fixed presets.
- Request state: idle, loading, success, or error.
- Polished result: AI-generated output displayed after a successful request.
- Error message: user-friendly message shown after validation, API, or network failure.

No user accounts, saved documents, collaboration state, or persistent content storage are required.

## Success Criteria

- SC-001: A user can complete the full flow of entering text, selecting one of six presets, polishing, viewing output, and copying output without navigating away from the page.
- SC-002: For each of the six presets, the generated request includes scenario-specific instructions matching the preset definition.
- SC-003: Inputs over 3000 characters are blocked before API submission and produce a friendly validation message.
- SC-004: Empty input is blocked before API submission and produces a friendly validation message.
- SC-005: While polishing is in progress, repeated clicks do not create duplicate concurrent polish requests.
- SC-006: Simulated API failure leaves the original input intact and displays a friendly retryable error message.
- SC-007: Copying a non-empty polished result places the complete result text on the clipboard and shows success feedback.

## Out of Scope

- User registration, login, profile, subscription, or billing.
- CMS, article management, folders, document library, or history.
- Real-time collaboration, comments, permissions, or sharing.
- Multi-page routing or app navigation.
- Sensitive data processing workflows.
- Custom user-defined prompt management.
- Additional AI providers or model selection.
