import { useMemo, useState } from "react";
import { polishText } from "./api/deepseek";
import CopyButton from "./components/CopyButton";
import FeedbackMessage from "./components/FeedbackMessage";
import PrimaryAction from "./components/PrimaryAction";
import ScenarioSelector from "./components/ScenarioSelector";
import TextPanel from "./components/TextPanel";
import { defaultScenarioId, scenarios } from "./config/scenarios";
import type { FeedbackType, RequestStatus, ScenarioId } from "./types";

const maxInputLength = 3000;

function getFriendlyError(error: unknown): string {
  if (error instanceof Error && error.message.includes("API Key")) {
    return error.message;
  }

  return "润色失败，请稍后重试。";
}

export default function App() {
  const [inputText, setInputText] = useState("");
  const [selectedScenarioId, setSelectedScenarioId] =
    useState<ScenarioId>(defaultScenarioId);
  const [resultText, setResultText] = useState("");
  const [requestStatus, setRequestStatus] = useState<RequestStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const selectedScenario = useMemo(
    () =>
      scenarios.find((scenario) => scenario.id === selectedScenarioId) ??
      scenarios[0],
    [selectedScenarioId],
  );

  const isLoading = requestStatus === "loading";
  const isOverLimit = inputText.length > maxInputLength;
  const trimmedInput = inputText.trim();

  const feedback = useMemo<{
    type: FeedbackType;
    message: string;
  }>(() => {
    if (isLoading) {
      return {
        type: "info",
        message: "润色中...",
      };
    }

    if (errorMessage.length > 0) {
      return {
        type: "error",
        message: errorMessage,
      };
    }

    if (copyStatus.length > 0) {
      return {
        type: "success",
        message: copyStatus,
      };
    }

    if (requestStatus === "success") {
      return {
        type: "success",
        message: "润色完成，可以复制结果。",
      };
    }

    return {
      type: "info",
      message: "",
    };
  }, [copyStatus, errorMessage, isLoading, requestStatus]);

  function handleInputChange(value: string) {
    setInputText(value);
    setCopyStatus("");

    if (errorMessage.length > 0) {
      setErrorMessage("");
    }
  }

  function handleScenarioSelect(scenarioId: ScenarioId) {
    setSelectedScenarioId(scenarioId);
    setCopyStatus("");
  }

  async function handlePolish() {
    setCopyStatus("");

    if (trimmedInput.length === 0) {
      setRequestStatus("error");
      setErrorMessage("请先粘贴需要润色的文本。");
      return;
    }

    if (isOverLimit) {
      setRequestStatus("error");
      setErrorMessage("单次润色文本不能超过 3000 字，请删减后再试。");
      return;
    }

    setRequestStatus("loading");
    setErrorMessage("");

    try {
      const response = await polishText({
        text: inputText,
        scenario: selectedScenario,
      });

      setResultText(response.text);
      setRequestStatus("success");
    } catch (error) {
      setRequestStatus("error");
      setErrorMessage(getFriendlyError(error));
    }
  }

  function handleCopied() {
    setCopyStatus("结果已复制到剪贴板。");
    setErrorMessage("");
  }

  function handleCopyError() {
    setCopyStatus("");
    setErrorMessage("复制失败，请手动选择结果文本复制。");
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-col gap-2 border-b border-slate-200 pb-5">
          <h1 className="text-3xl font-semibold tracking-normal text-slate-950">
            AI Text Polisher
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            粘贴文本，选择场景，让 DeepSeek 按预设语气完成一次高质量润色。
          </p>
        </header>

        <ScenarioSelector
          disabled={isLoading}
          onSelect={handleScenarioSelect}
          scenarios={scenarios}
          selectedScenarioId={selectedScenarioId}
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <TextPanel
            disabled={isLoading}
            maxLength={maxInputLength}
            mode="input"
            onChange={handleInputChange}
            placeholder="在这里粘贴需要润色的原始文本..."
            title="原始文本"
            value={inputText}
          />
          <TextPanel
            mode="output"
            placeholder="润色后的结果会显示在这里。"
            title="润色结果"
            value={resultText}
          />
        </div>

        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              当前场景：{selectedScenario.label}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {selectedScenario.description}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <PrimaryAction
              disabled={isLoading}
              isLoading={isLoading}
              onClick={handlePolish}
            />
            <CopyButton
              disabled={resultText.trim().length === 0}
              onCopied={handleCopied}
              onCopyError={handleCopyError}
              text={resultText}
            />
          </div>
        </div>

        <FeedbackMessage message={feedback.message} type={feedback.type} />
      </div>
    </main>
  );
}
