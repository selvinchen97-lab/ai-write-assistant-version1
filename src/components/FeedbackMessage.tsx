import type { FeedbackType } from "../types";

interface FeedbackMessageProps {
  type: FeedbackType;
  message: string;
}

const styles: Record<FeedbackType, string> = {
  info: "border-sky-200 bg-sky-50 text-sky-800",
  success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  error: "border-red-200 bg-red-50 text-red-700",
};

export default function FeedbackMessage({
  type,
  message,
}: FeedbackMessageProps) {
  if (message.length === 0) {
    return null;
  }

  return (
    <p className={`rounded-lg border px-4 py-3 text-sm ${styles[type]}`}>
      {message}
    </p>
  );
}
