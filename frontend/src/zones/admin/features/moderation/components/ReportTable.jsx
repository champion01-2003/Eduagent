
import { useMemo, useState } from "react";
import { Search, Eye } from "lucide-react";

const severityStyle = {
  high: "bg-red-500/10 text-red-500",
  medium: "bg-amber-500/10 text-amber-600",
  low: "bg-slate-500/10 text-slate-500",
};

const statusStyle = {
  pending: "bg-amber-500/10 text-amber-600",
  under_review: "bg-blue-500/10 text-blue-600",
  resolved: "bg-emerald-500/10 text-emerald-600",
  approved: "bg-emerald-500/10 text-emerald-600",
  rejected: "bg-red-500/10 text-red-500",
};

export default function ReportTable({ reports = [], type = "content", onView }) {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    const term = search.toLowerCase();

    return reports.filter((item) => {
      const searchable = type === "content"
        ? [item.id, item.title, item.type, item.category, item.reporter, item.owner]
        : [item.id, item.reportedUser, item.reportedBy, item.reason, item.description];

      return (
        searchable.join(" ").toLowerCase().includes(term) &&
        (severity === "all" || item.severity === severity) &&
        (status === "all" || item.status === status)
      );
    });
  }, [reports, search, severity, status, type]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reports..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-3 text-sm text-[var(--text)] outline-none focus:border-[var(--brass)]"
          />
        </div>

        <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]">
          <option value="all">All severities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text)]">
          <option value="all">All statuses</option>
          <option value="pending">Pending</option>
          <option value="under_review">Under review</option>
          <option value="resolved">Resolved</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="bg-[var(--surface-soft)] text-xs uppercase text-[var(--muted)]">
            <tr>
              <th className="px-4 py-4">Report</th>
              <th className="px-4 py-4">{type === "content" ? "Category" : "Reported user"}</th>
              <th className="px-4 py-4">Severity</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Submitted</th>
              <th className="px-4 py-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[var(--surface-soft)]">
                <td className="px-4 py-4">
                  <p className="font-semibold text-[var(--text)]">
                    {type === "content" ? item.title : item.id}
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {type === "content" ? item.id : item.reason}
                  </p>
                </td>

                <td className="px-4 py-4 text-[var(--muted)]">
                  {type === "content" ? item.category : item.reportedUser}
                </td>

                <td className="px-4 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${severityStyle[item.severity]}`}>
                    {item.severity}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[item.status] || ""}`}>
                    {item.status.replace("_", " ")}
                  </span>
                </td>

                <td className="px-4 py-4 text-xs text-[var(--muted)]">{item.submittedAt}</td>

                <td className="px-4 py-4">
                  <button
                    onClick={() => onView(item)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--text)] hover:bg-[var(--surface-soft)]"
                  >
                    <Eye size={14} />
                    Review
                  </button>
                </td>
              </tr>
            ))}

            {!filtered.length && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[var(--muted)]">
                  No matching reports found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[var(--muted)]">
        Showing {filtered.length} of {reports.length} reports.
      </p>
    </div>
  );
}
