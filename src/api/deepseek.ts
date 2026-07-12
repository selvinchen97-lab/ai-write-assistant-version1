import type { PolishRequest, PolishResponse } from "../types";

const deepseekEndpoint = "/api/chat/completions";
const missingKeyMessage = "缺少 DeepSeek API Key，请先配置 VITE_DEEPSEEK_API_KEY。";
const requestFailedMessage = "润色失败，请稍后重试。";

interface DeepSeekMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface DeepSeekRequestBody {
  model: "deepseek-chat";
  messages: DeepSeekMessage[];
  temperature: number;
  stream: false;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function extractPolishedText(payload: unknown): string | null {
  if (!isRecord(payload)) {
    return null;
  }

  const choices = payload.choices;

  if (!Array.isArray(choices) || choices.length === 0) {
    return null;
  }

  const firstChoice = choices[0];

  if (!isRecord(firstChoice)) {
    return null;
  }

  const message = firstChoice.message;

  if (!isRecord(message)) {
    return null;
  }

  const content = message.content;

  return typeof content === "string" && content.trim().length > 0
    ? content
    : null;
}

export async function polishText(
  request: PolishRequest,
): Promise<PolishResponse> {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

  if (typeof apiKey !== "string" || apiKey.trim().length === 0) {
    throw new Error(missingKeyMessage);
  }

  const body: DeepSeekRequestBody = {
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: request.scenario.systemPrompt,
      },
      {
        role: "user",
        content: request.text,
      },
    ],
    temperature: 0.7,
    stream: false,
  };

  let response: Response;

  try {
    response = await fetch(deepseekEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(requestFailedMessage);
  }

  if (!response.ok) {
    throw new Error(requestFailedMessage);
  }

  const payload: unknown = await response.json();
  const polishedText = extractPolishedText(payload);

  if (polishedText === null) {
    throw new Error(requestFailedMessage);
  }

  return {
    text: polishedText,
  };
}
