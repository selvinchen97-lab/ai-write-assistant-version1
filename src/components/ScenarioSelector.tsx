import type { PolishScenario, ScenarioId } from "../types";

interface ScenarioSelectorProps {
  scenarios: readonly PolishScenario[];
  selectedScenarioId: ScenarioId;
  disabled: boolean;
  onSelect: (scenarioId: ScenarioId) => void;
}

export default function ScenarioSelector({
  scenarios,
  selectedScenarioId,
  disabled,
  onSelect,
}: ScenarioSelectorProps) {
  return (
    <section aria-labelledby="scenario-title" className="space-y-3">
      <div>
        <h2
          id="scenario-title"
          className="text-sm font-semibold text-slate-900"
        >
          选择润色场景
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          选择一个预设，AI 会按对应语气和格式改写文本。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {scenarios.map((scenario) => {
          const isSelected = scenario.id === selectedScenarioId;

          return (
            <button
              aria-pressed={isSelected}
              className={`min-h-24 rounded-lg border px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                isSelected
                  ? "border-slate-950 bg-slate-950 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50"
              }`}
              disabled={disabled}
              key={scenario.id}
              onClick={() => onSelect(scenario.id)}
              type="button"
            >
              <span className="block text-sm font-semibold">
                {scenario.label}
              </span>
              <span
                className={`mt-1 block text-xs leading-5 ${
                  isSelected ? "text-slate-200" : "text-slate-500"
                }`}
              >
                {scenario.description}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
