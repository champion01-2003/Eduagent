
import { useState } from "react";
import { X, ShieldCheck } from "lucide-react";
import ModerationActionBar from "./ModerationActionBar";

export default function ReviewDetailsModal({
    report,
    type = "content",
    onClose,
    onAction,
}) {
    const [reason, setReason] = useState("");
    const [busy, setBusy] = useState(false);

    if (!report) return null;

    const isContent = type === "content";

    const handleAction = async (status) => {
        setBusy(true);

        try {
            await onAction(report, status, reason.trim());
            onClose();
        } finally {
            setBusy(false);
        }
    };

    const details = isContent
        ? [
            ["Content title", report.title],
            ["Content type", report.type],
            ["Category", report.category],
            ["Content owner", report.owner],
            ["Reported by", report.reporter],
        ]
        : [
            ["Reported user", report.reportedUser],
            ["Reported by", report.reportedBy],
            ["Reason", report.reason],
        ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !busy) onClose();
            }}
        >
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2 text-[var(--brass)]">
                            <ShieldCheck size={18} />
                            <span className="text-xs font-bold uppercase tracking-wider">Moderation review</span>
                        </div>
                        <h2 className="mt-2 text-xl font-bold text-[var(--text)]">
                            {report.id}
                        </h2>
                    </div>

                    <button
                        onClick={onClose}
                        disabled={busy}
                        className="rounded-lg p-2 text-[var(--muted)] hover:bg-[var(--surface-soft)]"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="mt-5 space-y-3">
                    {details.map(([label, value]) => (
                        <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-[var(--border)] pb-3 text-sm">
                            <span className="text-[var(--muted)]">{label}</span>
                            <span className="max-w-[65%] break-words text-right font-medium text-[var(--text)]">{value}</span>
                        </div>
                    ))}

                    <div>
                        <p className="mb-2 text-sm text-[var(--muted)]">Report description</p>
                        <p className="rounded-xl bg-[var(--surface-soft)] p-4 text-sm leading-6 text-[var(--text)]">
                            {report.description}
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-[var(--text)]">
                            Moderator notes (optional)
                        </label>
                        <textarea
                            value={reason}
                            onChange={(event) => setReason(event.target.value)}
                            rows={3}
                            placeholder="Enter the reason for your moderation decision..."
                            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
                        />
                    </div>
                </div>

                <div className="mt-6">
                    <ModerationActionBar
                        report={report}
                        type={type}
                        busy={busy}
                        onAction={handleAction}
                    />
                </div>
            </div>
        </div>
    );
}
