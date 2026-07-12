export type ScenarioId =
  | "academic"
  | "businessEmail"
  | "socialMedia"
  | "technicalDocs"
  | "creativeWriting"
  | "translationOptimization";

export type RequestStatus = "idle" | "loading" | "success" | "error";

export type FeedbackType = "info" | "success" | "error";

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
