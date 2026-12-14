
export default function ModerationActionBar({
  report,
  onAction,
  busy = false,
  type = "content",
}) {
  if (!report) return null;

  const isOpen = !["resolved", "approved", "rejected"].includes(report.status);

  return (
    <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
      {isOpen && report.status !== "under_review" && (
        <button
          disabled={busy}
          onClick={() => onAction("under_review")}
          className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
        >
          Start Review
        </button>
      )}

      {isOpen && type === "content" && (
        <>
          <button
            disabled={busy}
            onClick={() => onAction("approved")}
            className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            Approve
          </button>
          <button
            disabled={busy}
            onClick={() => onAction("rejected")}
            className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            Reject
          </button>
        </>
      )}

      {isOpen && (
        <button
          disabled={busy}
          onClick={() => onAction("resolved")}
          className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] disabled:opacity-50"
        >
          Mark Resolved
        </button>
      )}
    </div>
  );
}
