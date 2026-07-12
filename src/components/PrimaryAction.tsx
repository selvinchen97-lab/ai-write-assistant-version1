interface PrimaryActionProps {
  isLoading: boolean;
  disabled: boolean;
  onClick: () => void;
}

export default function PrimaryAction({
  isLoading,
  disabled,
  onClick,
}: PrimaryActionProps) {
  return (
    <button
      className="inline-flex h-11 items-center justify-center rounded-lg bg-slate-950 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {isLoading ? "润色中..." : "润色"}
    </button>
  );
}
