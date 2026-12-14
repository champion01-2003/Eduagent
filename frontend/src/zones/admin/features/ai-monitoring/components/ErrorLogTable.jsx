
import { useMemo, useState } from "react";
import { Search, ExternalLink } from "lucide-react";

const severityStyles = {
  high: "bg-red-500/10 text-red-500",
  medium: "bg-amber-500/10 text-amber-600",
  low: "bg-slate-500/10 text-slate-500",
};

export default function ErrorLogTable({ errors = [], onResolve, onView }) {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();

    return errors.filter((error) => {
      const matchesSearch = [
        error.id,
        error.agent,
        error.type,
        error.message,
        error.traceId,
      ].join(" ").toLowerCase().includes(term);

      return (
        matchesSearch &&
        (severity === "all" || error.severity === severity) &&
        (status === "all" || error.status === status)
      );
    });
  }, [errors, search, severity, status]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative sm:col-span-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search errors..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
          />
        </div>

        <select value={severity} onChange={(event) => setSeverity(event.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]">
          <option value="all">All severities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]">
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-[var(--surface-soft)] text-xs uppercase text-[var(--muted)]">
            <tr>
              {["Error", "Agent", "Severity", "Status", "Time", "Actions"].map((heading) => (
                <th key={heading} className="px-4 py-4 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((error) => (
              <tr key={error.id} className="hover:bg-[var(--surface-soft)]">
                <td className="px-4 py-4">
                  <p className="font-semibold text-[var(--text)]">{error.id}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">{error.type}</p>
                </td>
                <td className="px-4 py-4 text-[var(--text)]">{error.agent}</td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${severityStyles[error.severity]}`}>
                    {error.severity}
                  </span>
                </td>
                <td className="px-4 py-4 text-[var(--muted)]">{error.status}</td>
                <td className="px-4 py-4 text-xs text-[var(--muted)]">{error.time}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button onClick={() => onView(error)} className="rounded-lg border border-[var(--border)] p-2 text-[var(--text)] hover:bg-[var(--surface-soft)]" title="View details">
                      <ExternalLink size={15} />
                    </button>
                    {error.status === "open" && (
                      <button onClick={() => onResolve(error)} className="rounded-lg bg-[var(--ink)] px-3 py-2 text-xs font-semibold text-white">
                        Resolve
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}

            {!filtered.length && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-[var(--muted)]">
                  No matching error logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[var(--muted)]">Showing {filtered.length} of {errors.length} error logs.</p>
    </div>
  );
}
