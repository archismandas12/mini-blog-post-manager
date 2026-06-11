/**
 * Toast.tsx - Floating toast notifications for success / error feedback.
 *
 * Each toast auto-dismisses after 3 seconds.  Toasts stack vertically
 * in the bottom-right corner of the viewport.
 */

import { useEffect } from "react";
import type { ToastMessage } from "../types";

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}

export default function Toast({ toasts, onDismiss }: ToastProps) {
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[100] flex flex-col-reverse gap-3">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastMessage;
  onDismiss: (id: number) => void;
}) {
  /* Auto-dismiss after 3 seconds */
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const isSuccess = toast.type === "success";

  return (
    <div
      className={`
        pointer-events-auto flex items-center gap-3 rounded-xl px-5 py-3.5
        shadow-2xl backdrop-blur-md
        animate-[slideIn_0.3s_ease-out]
        ${
          isSuccess
            ? "bg-emerald-500/90 text-white shadow-emerald-500/30"
            : "bg-red-500/90 text-white shadow-red-500/30"
        }
      `}
      role="alert"
    >
      {/* Icon */}
      <span className="text-lg">{isSuccess ? "✅" : "❌"}</span>

      {/* Message */}
      <span className="text-sm font-medium">{toast.text}</span>

      {/* Close button */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="ml-2 rounded-full p-0.5 transition-colors hover:bg-white/20"
        aria-label="Dismiss"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}
