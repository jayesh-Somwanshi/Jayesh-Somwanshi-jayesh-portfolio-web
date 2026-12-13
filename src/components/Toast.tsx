import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 animate-[fadeUp_0.2s_ease-out]"
    >
      <div className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-slate-900/95 px-4 py-2.5 text-xs font-semibold text-white shadow-xl backdrop-blur-md dark:bg-slate-800/95">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        <span>{message}</span>
      </div>
    </div>
  );
}

