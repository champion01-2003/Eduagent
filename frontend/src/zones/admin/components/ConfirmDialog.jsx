
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";

export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  description = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  variant = "danger",
}) {
  const confirmStyle =
    variant === "danger"
      ? "bg-red-600 hover:bg-red-700"
      : "bg-[var(--ink)] hover:opacity-90";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onCancel?.();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-dialog-title"
            className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-red-500/10 p-3 text-red-500">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={onCancel}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
              >
                <X size={18} />
              </button>
            </div>

            <h2
              id="confirm-dialog-title"
              className="mt-5 text-lg font-bold text-[var(--text)]"
            >
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {description}
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 rounded-xl border border-[var(--border)] px-4 py-3 text-xs font-semibold text-[var(--text)] hover:bg-[var(--surface-soft)]"
              >
                {cancelText}
              </button>

              <button
                type="button"
                onClick={onConfirm}
                className={`flex-1 rounded-xl px-4 py-3 text-xs font-semibold text-white transition ${confirmStyle}`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
