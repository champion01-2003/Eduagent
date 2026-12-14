
import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";

import ErrorLogTable from "../components/ErrorLogTable";
import {
  getErrorLogs,
  updateErrorStatus,
} from "../api/aiMonitoringApi";

export default function ErrorLogsPage() {
  const [errors, setErrors] = useState([]);
  const [selectedError, setSelectedError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getErrorLogs()
      .then((data) => {
        if (active) setErrors(data);
      })
      .catch(() => {
        if (active) toast.error("Unable to load error logs");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const resolveError = async (error) => {
    try {
      const updated = await updateErrorStatus(error.id, "resolved");

      setErrors((current) =>
        current.map((item) => item.id === updated.id ? updated : item)
      );

      if (selectedError?.id === updated.id) {
        setSelectedError(updated);
      }

      toast.success(`${error.id} marked as resolved`);
    } catch {
      toast.error("Unable to update error status");
    }
  };

  const openCount = errors.filter((item) => item.status === "open").length;
  const highCount = errors.filter((item) => item.severity === "high").length;
  const resolvedCount = errors.filter((item) => item.status === "resolved").length;

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">
          Administration / AI Monitoring
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">AI Error Logs</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Inspect AI agent failures and track their resolution status.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <AlertCircle size={20} className="text-red-500" />
          <p className="mt-3 text-sm text-[var(--muted)]">Open errors</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{openCount}</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <AlertTriangle size={20} className="text-amber-500" />
          <p className="mt-3 text-sm text-[var(--muted)]">High severity</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{highCount}</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <CheckCircle2 size={20} className="text-emerald-600" />
          <p className="mt-3 text-sm text-[var(--muted)]">Resolved errors</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{resolvedCount}</p>
        </div>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[var(--text)]">Error Log Records</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Search, filter, inspect, and resolve recorded errors.
          </p>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading error logs...</p>
        ) : (
          <ErrorLogTable
            errors={errors}
            onResolve={resolveError}
            onView={setSelectedError}
          />
        )}
      </section>

      {selectedError && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedError(null);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--brass)]">
                  Error details
                </p>
                <h2 className="mt-2 text-xl font-bold text-[var(--text)]">
                  {selectedError.id}
                </h2>
              </div>
              <button
                onClick={() => setSelectedError(null)}
                className="rounded-lg px-3 py-1 text-sm text-[var(--muted)] hover:bg-[var(--surface-soft)]"
              >
                Close
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              {[
                ["Agent", selectedError.agent],
                ["Error type", selectedError.type],
                ["Severity", selectedError.severity],
                ["Status", selectedError.status],
                ["Timestamp", selectedError.time],
                ["Trace ID", selectedError.traceId],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
                  <span className="text-[var(--muted)]">{label}</span>
                  <span className="text-right font-medium text-[var(--text)]">{value}</span>
                </div>
              ))}

              <div>
                <p className="mb-2 text-[var(--muted)]">Message</p>
                <p className="rounded-xl bg-[var(--surface-soft)] p-4 leading-6 text-[var(--text)]">
                  {selectedError.message}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              {selectedError.status === "open" && (
                <button
                  onClick={() => resolveError(selectedError)}
                  className="rounded-xl bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Mark as resolved
                </button>
              )}
              <button
                onClick={() => setSelectedError(null)}
                className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
