interface TextPanelProps {
  title: string;
  value: string;
  placeholder: string;
  mode: "input" | "output";
  maxLength?: number;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export default function TextPanel({
  title,
  value,
  placeholder,
  mode,
  maxLength,
  disabled = false,
  onChange,
}: TextPanelProps) {
  const isInput = mode === "input";
  const isOverLimit = maxLength !== undefined && value.length > maxLength;
  const counterText =
    maxLength === undefined ? `${value.length} 字` : `${value.length}/${maxLength}`;

  return (
    <section className="flex min-h-96 flex-col rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
        <span
          className={`text-xs ${
            isOverLimit ? "font-semibold text-red-600" : "text-slate-500"
          }`}
        >
          {counterText}
        </span>
      </div>

      <textarea
        aria-label={title}
        className="min-h-80 flex-1 resize-none rounded-b-lg bg-transparent p-4 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-50"
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        readOnly={!isInput}
        value={value}
      />
    </section>
  );
}
