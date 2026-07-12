interface CopyButtonProps {
  text: string;
  disabled: boolean;
  onCopied: () => void;
  onCopyError: () => void;
}

export default function CopyButton({
  text,
  disabled,
  onCopied,
  onCopyError,
}: CopyButtonProps) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      onCopied();
    } catch {
      onCopyError();
    }
  }

  return (
    <button
      className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
      disabled={disabled}
      onClick={handleCopy}
      type="button"
    >
      复制结果
    </button>
  );
}
